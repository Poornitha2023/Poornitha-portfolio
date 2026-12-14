import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, label, [data-cursor-hover="true"]';

interface GlowingCursorProps {
  theme?: 'dark' | 'light';
}

/**
 * Custom luminous white dot cursor matching the minimal glowing-orb aesthetic.
 * Replaces the native desktop pointer and hides smoothly whenever scrolling.
 */
export function GlowingCursor({ theme = 'dark' }: GlowingCursorProps) {
  const [enabled, setEnabled] = useState(false);
  const [hasMoved, setHasMoved] = useState(false);
  const [isOutside, setIsOutside] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const dotX = useSpring(mouseX, { stiffness: 650, damping: 38, mass: 0.32 });
  const dotY = useSpring(mouseY, { stiffness: 650, damping: 38, mass: 0.32 });

  const scrollIdleTimerRef = useRef<number | null>(null);
  const lastScrollAtRef = useRef<number>(0);
  const lastScrollYRef = useRef<number>(0);

  useEffect(() => {
    const finePointerQuery = window.matchMedia('(any-pointer: fine)');
    setEnabled(finePointerQuery.matches);

    const onMediaChange = (e: MediaQueryListEvent) => setEnabled(e.matches);
    finePointerQuery.addEventListener('change', onMediaChange);

    const onPointerTypeDetect = (e: PointerEvent) => {
      if (e.pointerType === 'mouse' || e.pointerType === 'pen') {
        setEnabled(true);
      } else if (e.pointerType === 'touch') {
        setEnabled(false);
      }
    };

    window.addEventListener('pointerdown', onPointerTypeDetect, { passive: true });
    return () => {
      finePointerQuery.removeEventListener('change', onMediaChange);
      window.removeEventListener('pointerdown', onPointerTypeDetect);
    };
  }, []);

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove('custom-cursor-enabled');
      return;
    }

    document.documentElement.classList.add('custom-cursor-enabled');
    lastScrollYRef.current = window.scrollY;

    const scheduleScrollRestore = () => {
      if (scrollIdleTimerRef.current !== null) {
        window.clearTimeout(scrollIdleTimerRef.current);
      }
      scrollIdleTimerRef.current = window.setTimeout(() => {
        setIsScrolling(false);
        scrollIdleTimerRef.current = null;
      }, 520);
    };

    const triggerScrollHide = () => {
      lastScrollAtRef.current = performance.now();
      setIsScrolling(true);
      scheduleScrollRestore();
    };

    const onWheel = () => {
      triggerScrollHide();
    };

    const onScroll = () => {
      const nextY = window.scrollY;
      if (Math.abs(nextY - lastScrollYRef.current) > 1) {
        lastScrollYRef.current = nextY;
        triggerScrollHide();
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') {
        setEnabled(false);
        return;
      }

      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setHasMoved(true);
      setIsOutside(false);

      // Keep cursor removed during active scroll momentum
      if (performance.now() - lastScrollAtRef.current > 260) {
        setIsScrolling(false);
        if (scrollIdleTimerRef.current !== null) {
          window.clearTimeout(scrollIdleTimerRef.current);
          scrollIdleTimerRef.current = null;
        }
      }

      const target = e.target as HTMLElement | null;
      setIsHovering(Boolean(target?.closest(INTERACTIVE_SELECTOR)));
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== 'touch') setIsPressed(true);
    };
    const onPointerUp = () => setIsPressed(false);
    const onMouseLeave = () => setIsOutside(true);
    const onMouseEnter = () => setIsOutside(false);

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true, capture: true });
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    return () => {
      document.documentElement.classList.remove('custom-cursor-enabled');
      if (scrollIdleTimerRef.current !== null) {
        window.clearTimeout(scrollIdleTimerRef.current);
      }
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('scroll', onScroll, { capture: true });
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled) return null;

  const visible = hasMoved && !isOutside && !isScrolling;
  const coreScale = !visible ? 0.1 : isPressed ? 0.78 : isHovering ? 1.35 : 1;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
    >
      {/* Soft ambient glow halo */}
      <motion.div
        style={{ x: dotX, y: dotY }}
        animate={{
          opacity: visible ? (isHovering ? 0.92 : 0.75) : 0,
          scale: !visible ? 0.15 : isHovering ? 1.55 : 1,
        }}
        transition={{ duration: 0.16, ease: 'easeOut' }}
        className={`fixed left-0 top-0 -ml-4 -mt-4 h-8 w-8 rounded-full blur-[7px] ${
          theme === 'dark' ? 'bg-white/25' : 'bg-slate-900/15'
        }`}
      />

      {/* Delicate ring when hovering interactive buttons/links */}
      <motion.div
        style={{ x: dotX, y: dotY }}
        animate={{
          opacity: visible && isHovering ? 0.55 : 0,
          scale: visible && isHovering ? (isPressed ? 0.88 : 1) : 0.5,
        }}
        transition={{ duration: 0.16 }}
        className={`fixed left-0 top-0 -ml-3.5 -mt-3.5 h-7 w-7 rounded-full border ${
          theme === 'dark' ? 'border-white/70' : 'border-slate-900/70'
        }`}
      />

      {/* Primary luminous white dot */}
      <motion.div
        style={{ x: dotX, y: dotY }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: coreScale,
        }}
        transition={{ duration: 0.14, ease: 'easeOut' }}
        className="fixed left-0 top-0 -ml-1.5 -mt-1.5 h-3 w-3 rounded-full bg-white mix-blend-difference shadow-[0_0_12px_3px_rgba(255,255,255,0.8)]"
      />
    </div>
  );
}

