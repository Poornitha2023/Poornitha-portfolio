import { useEffect } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';

interface ConstellationWatermarkProps {
  theme: 'dark' | 'light';
}

/**
 * Animated architectural background watermark ("POORNITHA REDDY") featuring
 * continuous opposing drift, mouse-reactive parallax, rotating orbital geometry,
 * shimmering outline strokes, and scroll-linked depth.
 */
export function ConstellationWatermark({ theme }: ConstellationWatermarkProps) {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();

  const scrollTopX = useTransform(scrollYProgress, [0, 1], [-30, 30]);
  const scrollBottomX = useTransform(scrollYProgress, [0, 1], [34, -34]);
  const scrollDriftY = useTransform(scrollYProgress, [0, 1], [20, -40]);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 75, damping: 24 });
  const smoothY = useSpring(pointerY, { stiffness: 75, damping: 24 });

  useEffect(() => {
    if (prefersReduced) return;
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 26;
      const ny = (e.clientY / window.innerHeight - 0.5) * 18;
      pointerX.set(nx);
      pointerY.set(ny);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, [prefersReduced, pointerX, pointerY]);

  const isDark = theme === 'dark';
  const strokeMain = isDark ? 'rgba(255, 255, 255, 0.14)' : 'rgba(37, 99, 235, 0.20)';
  const strokeHighlight = isDark ? 'rgba(255, 255, 255, 0.4)' : 'rgba(225, 29, 72, 0.38)';
  const strokeAccent = isDark ? 'rgba(255, 255, 255, 0.24)' : 'rgba(225, 29, 72, 0.28)';
  const strokeBlue = isDark ? 'rgba(255, 255, 255, 0.2)' : 'rgba(59, 130, 246, 0.28)';
  const fillSoft = isDark ? 'rgba(255, 255, 255, 0.02)' : 'rgba(59, 130, 246, 0.03)';
  const ringStroke = isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(99, 102, 241, 0.14)';
  const dotColor = isDark ? 'rgba(255, 255, 255, 0.45)' : 'rgba(225, 29, 72, 0.38)';

  return (
    <div
      aria-hidden="true"
      style={{
        maskImage:
          'radial-gradient(ellipse 84% 74% at 50% 50%, black 46%, transparent 96%)',
        WebkitMaskImage:
          'radial-gradient(ellipse 84% 74% at 50% 50%, black 46%, transparent 96%)',
      }}
      className="pointer-events-none fixed inset-0 z-0 flex items-center justify-center overflow-hidden"
    >
      <motion.div
        style={{
          y: scrollDriftY,
          x: smoothX,
          translateY: smoothY,
        }}
        animate={prefersReduced ? undefined : { y: [-8, 8, -8] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        className="relative flex w-full max-w-[1160px] flex-col items-center justify-center px-4 select-none"
      >
        {/* Outer rotating orbital ring */}
        <motion.svg
          animate={prefersReduced ? undefined : { rotate: 360 }}
          transition={{ duration: 54, repeat: Infinity, ease: 'linear' }}
          viewBox="0 0 560 560"
          className="pointer-events-none absolute h-[430px] w-[430px] sm:h-[600px] sm:w-[600px]"
        >
          <circle
            cx="280"
            cy="280"
            r="254"
            fill="none"
            stroke={ringStroke}
            strokeWidth="1"
            strokeDasharray="6 11"
          />
          <circle cx="280" cy="26" r="3.6" fill={dotColor} />
          <circle cx="534" cy="280" r="3.2" fill={strokeAccent} />
          <circle cx="100" cy="460" r="2.8" fill={strokeBlue} />
        </motion.svg>

        {/* Inner counter-rotating orbital ring */}
        <motion.svg
          animate={prefersReduced ? undefined : { rotate: -360 }}
          transition={{ duration: 38, repeat: Infinity, ease: 'linear' }}
          viewBox="0 0 560 560"
          className="pointer-events-none absolute h-[340px] w-[340px] sm:h-[450px] sm:w-[450px]"
        >
          <circle
            cx="280"
            cy="280"
            r="196"
            fill="none"
            stroke={ringStroke}
            strokeWidth="0.95"
            strokeDasharray="2 10"
          />
          <circle cx="280" cy="84" r="3" fill={strokeAccent} />
          <circle cx="280" cy="476" r="3" fill={dotColor} />
        </motion.svg>

        {/* Row 1: Continuously gliding + shimmering "POORNITHA" */}
        <motion.div style={{ x: scrollTopX }} className="relative z-10 flex w-full justify-center">
          <motion.svg
            animate={prefersReduced ? undefined : { x: [-26, 26, -26] }}
            transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
            viewBox="0 0 1100 170"
            className="w-[94vw] max-w-[1060px] overflow-visible"
          >
            <defs>
              <motion.linearGradient
                id="poornitha-shimmer"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
                animate={
                  prefersReduced
                    ? undefined
                    : { x1: ['-60%', '100%', '-60%'], x2: ['0%', '160%', '0%'] }
                }
                transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
              >
                <stop offset="0%" stopColor={strokeMain} stopOpacity="0.25" />
                <stop offset="38%" stopColor={strokeBlue} stopOpacity="0.85" />
                <stop offset="50%" stopColor={strokeHighlight} stopOpacity="1" />
                <stop offset="62%" stopColor={strokeMain} stopOpacity="0.85" />
                <stop offset="100%" stopColor={strokeMain} stopOpacity="0.25" />
              </motion.linearGradient>
            </defs>
            <text
              x="550"
              y="132"
              textAnchor="middle"
              fill={fillSoft}
              stroke="url(#poornitha-shimmer)"
              strokeWidth="1.35"
              style={{
                fontFamily: "'Bebas Neue', Impact, sans-serif",
                fontSize: '150px',
                letterSpacing: '0.16em',
              }}
            >
              POORNITHA
            </text>
          </motion.svg>
        </motion.div>

        {/* Pulsing center divider */}
        <div className="relative z-10 my-1.5 flex items-center gap-3">
          <motion.span
            animate={prefersReduced ? undefined : { scaleX: [0.7, 1.2, 0.7] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className={`h-[1px] w-16 origin-right sm:w-32 ${isDark ? 'bg-white/15' : 'bg-slate-900/15'
              }`}
          />
          <motion.span
            animate={prefersReduced ? undefined : { scale: [1, 1.55, 1], opacity: [0.55, 1, 0.55] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="h-1.5 w-1.5 rounded-full bg-[#e50914]/75 shadow-[0_0_10px_rgba(229,9,20,0.6)]"
          />
          <motion.span
            animate={prefersReduced ? undefined : { scaleX: [0.7, 1.2, 0.7] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className={`h-[1px] w-16 origin-left sm:w-32 ${isDark ? 'bg-white/15' : 'bg-slate-900/15'
              }`}
          />
        </div>

        {/* Row 2: Counter-gliding + shimmering "REDDY" */}
        <motion.div
          style={{ x: scrollBottomX }}
          className="relative z-10 flex w-full justify-center"
        >
          <motion.svg
            animate={prefersReduced ? undefined : { x: [28, -28, 28] }}
            transition={{ duration: 17, repeat: Infinity, ease: 'easeInOut' }}
            viewBox="0 0 900 130"
            className="w-[78vw] max-w-[780px] overflow-visible"
          >
            <defs>
              <motion.linearGradient
                id="reddy-shimmer"
                x1="100%"
                y1="0%"
                x2="0%"
                y2="0%"
                animate={
                  prefersReduced
                    ? undefined
                    : { x1: ['160%', '0%', '160%'], x2: ['100%', '-60%', '100%'] }
                }
                transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
              >
                <stop offset="0%" stopColor={strokeMain} stopOpacity="0.25" />
                <stop offset="44%" stopColor={strokeAccent} stopOpacity="0.92" />
                <stop offset="50%" stopColor={strokeHighlight} stopOpacity="1" />
                <stop offset="56%" stopColor={strokeAccent} stopOpacity="0.92" />
                <stop offset="100%" stopColor={strokeMain} stopOpacity="0.25" />
              </motion.linearGradient>
            </defs>
            <text
              x="450"
              y="102"
              textAnchor="middle"
              fill="none"
              stroke="url(#reddy-shimmer)"
              strokeWidth="1.3"
              style={{
                fontFamily: "'Bebas Neue', Impact, sans-serif",
                fontSize: '112px',
                letterSpacing: '0.38em',
              }}
            >
              REDDY
            </text>
          </motion.svg>
        </motion.div>
      </motion.div>
    </div>
  );
}
