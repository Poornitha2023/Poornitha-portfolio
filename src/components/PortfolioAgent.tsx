import { FormEvent, ReactNode, useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Compass,
  FileText,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';
import {
  AGENT_NAME,
  AGENT_TAGLINE,
  AgentAction,
  AgentContext,
  INITIAL_SUGGESTIONS,
  generatePortfolioReply,
} from '../utils/portfolioAgent';

interface ChatMessage {
  id: string;
  role: 'assistant' | 'user';
  text: string;
  actions?: AgentAction[];
  followUps?: string[];
}

interface PortfolioAgentProps {
  open: boolean;
  onToggle: (nextOpen: boolean) => void;
  onNavigateSection: (sectionId: string) => void;
  onOpenResumeModal: () => void;
  theme: 'dark' | 'light';
}

function createWelcomeMessage(): ChatMessage {
  return {
    id: 'welcome',
    role: 'assistant',
    text: [
      `Hi! I'm **${AGENT_NAME}**, ${PERSONAL_INFO.fullName}'s portfolio AI guide.`,
      '',
      `I **only** answer questions about Poornitha's portfolio — ask me about her **7 projects**, **coding profiles** (LeetCode, CodeChef, HackerRank, Codeforces, CSES, Codolio, GitHub), **NIT Goa research**, **skills**, **certifications**, **education**, or **resume**.`,
    ].join('\n'),
    followUps: INITIAL_SUGGESTIONS,
  };
}

/** Custom orbital constellation emblem matching ConstellationWatermark */
export function NiraOrbIcon({ size = 'md' }: { size?: 'sm' | 'md' }) {
  const gradId = useId();
  const dim = size === 'sm' ? 'h-5 w-5' : 'h-7 w-7';
  return (
    <span className={`relative inline-flex shrink-0 items-center justify-center ${dim}`}>
      <svg viewBox="0 0 36 36" className="h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#e50914" />
            <stop offset="55%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#f97316" />
          </linearGradient>
        </defs>
        <circle
          cx="18"
          cy="18"
          r="15.5"
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth="1.6"
          strokeDasharray="5 3"
        />
        <circle cx="18" cy="18" r="11" fill={`url(#${gradId})`} opacity="0.92" />
        <path
          d="M18 9.2 L19.9 16.1 L26.8 18 L19.9 19.9 L18 26.8 L16.1 19.9 L9.2 18 L16.1 16.1 Z"
          fill="#ffffff"
        />
      </svg>
    </span>
  );
}

function renderInlineFormatting(line: string, isLight: boolean): ReactNode[] {
  const tokenRegex = /(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*|_[^_]+_)/g;
  const parts = line.split(tokenRegex);

  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong
          key={idx}
          className={`font-semibold ${isLight ? 'text-slate-950' : 'text-white'}`}
        >
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={idx}
          className={`rounded px-1.5 py-0.5 font-mono-code text-[11px] ${
            isLight
              ? 'bg-blue-50 text-blue-700 border border-blue-200'
              : 'bg-white/10 text-blue-200 border border-white/10'
          }`}
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (
      (part.startsWith('*') && part.endsWith('*')) ||
      (part.startsWith('_') && part.endsWith('_'))
    ) {
      return (
        <em
          key={idx}
          className={`not-italic font-mono-code text-[11px] uppercase tracking-wider ${
            isLight ? 'text-orange-700' : 'text-orange-300'
          }`}
        >
          {part.slice(1, -1)}
        </em>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

function FormattedMessage({ text, isLight }: { text: string; isLight: boolean }) {
  const lines = text.split('\n');

  return (
    <div className="space-y-1.5 text-[13px] leading-relaxed">
      {lines.map((line, i) => {
        const trimmed = line.trim();
        if (!trimmed) {
          return <div key={i} className="h-1" />;
        }
        if (trimmed.startsWith('- ')) {
          return (
            <div key={i} className="flex items-start gap-2 pl-0.5">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
              <span className="min-w-0 flex-1">
                {renderInlineFormatting(trimmed.slice(2), isLight)}
              </span>
            </div>
          );
        }
        return <p key={i}>{renderInlineFormatting(trimmed, isLight)}</p>;
      })}
    </div>
  );
}

export function PortfolioAgent({
  open,
  onToggle,
  onNavigateSection,
  onOpenResumeModal,
  theme,
}: PortfolioAgentProps) {
  const [messages, setMessages] = useState<ChatMessage[]>(() => [createWelcomeMessage()]);
  const [input, setInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [context, setContext] = useState<AgentContext>({});
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const replyTimerRef = useRef<number | null>(null);

  const isLight = theme === 'light';

  useEffect(() => {
    if (!open) return;
    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 180);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onToggle(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onToggle]);

  useEffect(() => {
    if (!scrollAreaRef.current) return;
    scrollAreaRef.current.scrollTo({
      top: scrollAreaRef.current.scrollHeight,
      behavior: 'smooth',
    });
  }, [messages, isThinking, open]);

  useEffect(() => {
    return () => {
      if (replyTimerRef.current !== null) {
        window.clearTimeout(replyTimerRef.current);
      }
    };
  }, []);

  const sendQuery = (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || isThinking) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsThinking(true);

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const delayMs = prefersReduced ? 20 : 240;

    if (replyTimerRef.current !== null) {
      window.clearTimeout(replyTimerRef.current);
    }

    replyTimerRef.current = window.setTimeout(() => {
      const reply = generatePortfolioReply(trimmed, context);
      setContext(reply.context);
      const assistantMsg: ChatMessage = {
        id: `nira-${Date.now()}`,
        role: 'assistant',
        text: reply.text,
        actions: reply.actions,
        followUps: reply.followUps,
      };
      setMessages((prev) => [...prev, assistantMsg]);
      setIsThinking(false);
      replyTimerRef.current = null;
    }, delayMs);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendQuery(input);
  };

  const handleReset = () => {
    if (replyTimerRef.current !== null) {
      window.clearTimeout(replyTimerRef.current);
      replyTimerRef.current = null;
    }
    setIsThinking(false);
    setContext({});
    setMessages([createWelcomeMessage()]);
  };

  const handleActionClick = (action: AgentAction) => {
    if (action.kind === 'scroll') {
      onNavigateSection(action.sectionId);
      if (window.innerWidth < 640) {
        onToggle(false);
      }
      return;
    }
    if (action.kind === 'modal') {
      onOpenResumeModal();
      return;
    }
    window.open(action.url, '_blank', 'noopener,noreferrer');
  };

  const lastAssistantId = [...messages].reverse().find((m) => m.role === 'assistant')?.id;

  return (
    <>
      {/* Floating Launcher Pill */}
      <AnimatePresence>
        {!open && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.9, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 16 }}
            transition={{ duration: 0.25 }}
            onClick={() => onToggle(true)}
            aria-label={`Ask ${AGENT_NAME} AI about Yanamala Poornitha's portfolio`}
            className={`group fixed bottom-5 right-5 z-40 flex items-center gap-2.5 rounded-full border px-4 py-2.5 shadow-2xl backdrop-blur-xl transition duration-300 hover:-translate-y-0.5 sm:bottom-6 sm:right-6 ${
              isLight
                ? 'border-blue-500/30 bg-white/90 text-slate-900 shadow-[0_12px_32px_rgba(37,99,235,0.18)] hover:border-blue-500/60'
                : 'border-white/20 bg-[#0d1322]/90 text-white shadow-[0_14px_36px_rgba(0,0,0,0.65),0_0_24px_rgba(59,130,246,0.22)] hover:border-blue-400/60'
            }`}
          >
            <NiraOrbIcon size="md" />
            <div className="text-left leading-tight">
              <div className="flex items-center gap-1.5">
                <span className="font-display text-base tracking-[0.1em]">ASK {AGENT_NAME.toUpperCase()}</span>
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_6px_#34d399]" />
              </div>
              <p
                className={`font-mono-code text-[9px] uppercase tracking-[0.16em] ${
                  isLight ? 'text-slate-600' : 'text-slate-400'
                }`}
              >
                Portfolio AI
              </p>
            </div>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Expandable Glassmorphic AI Panel */}
      <AnimatePresence>
        {open && (
          <motion.section
            role="dialog"
            aria-label={`${AGENT_NAME} — ${AGENT_TAGLINE}`}
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className={`fixed inset-x-3 bottom-3 z-50 flex h-[min(600px,calc(100vh-5.5rem))] flex-col overflow-hidden rounded-3xl border backdrop-blur-2xl sm:inset-x-auto sm:bottom-6 sm:right-6 sm:w-[410px] ${
              isLight
                ? 'border-indigo-200/80 bg-white/95 text-slate-900 shadow-[0_24px_60px_rgba(37,99,235,0.16)]'
                : 'border-white/15 bg-[#0a0f1d]/95 text-slate-100 shadow-[0_24px_65px_rgba(0,0,0,0.75)]'
            }`}
          >
            {/* Header */}
            <div
              className={`relative flex items-center justify-between border-b px-4 py-3.5 ${
                isLight
                  ? 'border-slate-200 bg-gradient-to-r from-blue-50/90 via-white to-rose-50/80'
                  : 'border-white/10 bg-gradient-to-r from-[#131b2e] via-[#0d1220] to-[#1a0d14]'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-blue-500/30 bg-gradient-to-br from-[#e50914]/20 via-blue-600/20 to-orange-500/20">
                  <NiraOrbIcon size="md" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2
                      className={`font-display text-xl leading-none tracking-[0.1em] ${
                        isLight ? 'text-slate-950' : 'text-white'
                      }`}
                    >
                      {AGENT_NAME.toUpperCase()}
                    </h2>
                    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/35 bg-emerald-500/15 px-2 py-0.5 font-mono-code text-[9px] font-semibold uppercase tracking-wider text-emerald-400">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      Portfolio Only
                    </span>
                  </div>
                  <p
                    className={`mt-0.5 font-mono-code text-[10px] ${
                      isLight ? 'text-slate-600' : 'text-slate-400'
                    }`}
                  >
                    {AGENT_TAGLINE}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleReset}
                  title="Reset conversation"
                  aria-label="Reset conversation"
                  className={`rounded-xl border p-2 transition ${
                    isLight
                      ? 'border-slate-200 bg-white text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                      : 'border-white/10 bg-white/5 text-slate-300 hover:bg-white/15 hover:text-white'
                  }`}
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onToggle(false)}
                  title={`Close ${AGENT_NAME}`}
                  aria-label={`Close ${AGENT_NAME} assistant`}
                  className={`rounded-xl border p-2 transition ${
                    isLight
                      ? 'border-slate-200 bg-white text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                      : 'border-white/10 bg-white/5 text-slate-300 hover:bg-white/15 hover:text-white'
                  }`}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Messages Scroll Container (Lenis isolated) */}
            <div
              ref={scrollAreaRef}
              data-lenis-prevent
              data-lenis-prevent-wheel
              data-lenis-prevent-touch
              className="flex-1 space-y-4 overflow-y-auto px-4 py-4"
            >
              {messages.map((msg) => {
                const isUser = msg.role === 'user';
                const showFollowUps =
                  !isUser && msg.id === lastAssistantId && !isThinking && msg.followUps?.length;

                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 ${
                        isUser
                          ? 'keep-white rounded-br-sm bg-blue-600 text-white shadow-md'
                          : isLight
                          ? 'rounded-bl-sm border border-slate-200/90 bg-slate-50/95 text-slate-800'
                          : 'rounded-bl-sm border border-white/10 bg-white/[0.05] text-slate-200'
                      }`}
                    >
                      {isUser ? (
                        <p className="text-[13px] leading-relaxed">{msg.text}</p>
                      ) : (
                        <FormattedMessage text={msg.text} isLight={isLight} />
                      )}

                      {/* Action Buttons */}
                      {!isUser && msg.actions && msg.actions.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-1.5 border-t border-white/10 pt-2.5">
                          {msg.actions.map((action) => (
                            <button
                              key={`${action.kind}-${action.label}`}
                              type="button"
                              onClick={() => handleActionClick(action)}
                              className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 font-mono-code text-[10px] font-semibold transition ${
                                action.kind === 'modal'
                                  ? 'keep-white border-[#e50914]/40 bg-[#e50914] text-white hover:bg-red-600'
                                  : isLight
                                  ? 'border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100'
                                  : 'border-blue-500/30 bg-blue-500/15 text-blue-200 hover:bg-blue-500/25'
                              }`}
                            >
                              {action.kind === 'modal' && <FileText className="h-3 w-3" />}
                              {action.kind === 'scroll' && <Compass className="h-3 w-3" />}
                              <span>{action.label}</span>
                              {action.kind === 'link' && <ArrowUpRight className="h-3 w-3" />}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Follow-up Suggestion Chips */}
                    {showFollowUps && (
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {msg.followUps!.map((chip) => (
                          <button
                            key={chip}
                            type="button"
                            onClick={() => sendQuery(chip)}
                            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-medium transition ${
                              isLight
                                ? 'border-slate-200 bg-white text-slate-700 hover:border-blue-400 hover:bg-blue-50 hover:text-blue-700'
                                : 'border-white/12 bg-white/[0.04] text-slate-300 hover:border-blue-400/50 hover:bg-blue-500/15 hover:text-white'
                            }`}
                          >
                            <Sparkles className="h-2.5 w-2.5 text-orange-400" />
                            <span>{chip}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              {isThinking && (
                <div className="flex items-start">
                  <div
                    className={`inline-flex items-center gap-1.5 rounded-2xl rounded-bl-sm border px-3.5 py-2.5 ${
                      isLight
                        ? 'border-slate-200 bg-slate-50 text-slate-600'
                        : 'border-white/10 bg-white/[0.05] text-slate-300'
                    }`}
                  >
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-blue-400 [animation-delay:0ms]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#e50914] [animation-delay:120ms]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-orange-400 [animation-delay:240ms]" />
                  </div>
                </div>
              )}
            </div>

            {/* Input Form */}
            <form
              onSubmit={handleSubmit}
              className={`border-t p-3 ${
                isLight
                  ? 'border-slate-200 bg-slate-50/90'
                  : 'border-white/10 bg-[#070a12]/90'
              }`}
            >
              <div className="flex items-center gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about projects, coding profiles, skills..."
                  aria-label={`Message ${AGENT_NAME}`}
                  className={`min-w-0 flex-1 rounded-xl border px-3.5 py-2.5 text-xs transition focus:outline-none ${
                    isLight
                      ? 'border-slate-200 bg-white text-slate-900 placeholder-slate-400 focus:border-blue-500'
                      : 'border-white/15 bg-[#0b101d] text-white placeholder-slate-500 focus:border-blue-500'
                  }`}
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isThinking}
                  aria-label="Send message"
                  className="keep-white inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white shadow transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-45"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
              <p
                className={`mt-1.5 text-center font-mono-code text-[9px] uppercase tracking-[0.16em] ${
                  isLight ? 'text-slate-500' : 'text-slate-500'
                }`}
              >
                {AGENT_NAME} • Exclusively {PERSONAL_INFO.displayBrand}&apos;s Portfolio
              </p>
            </form>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}
