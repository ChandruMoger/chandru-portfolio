import type { MouseEvent, ReactNode } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
} from 'framer-motion';

import { MONO_EASE } from '../lib/motion';

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 34,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-zinc-950 dark:bg-zinc-100"
    />
  );
}

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  inverted?: boolean;
  hoverLift?: boolean;
  delay?: number;
}

export function SpotlightCard({
  children,
  className = '',
  inverted = false,
  hoverLift = true,
  delay = 0,
}: SpotlightCardProps) {
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set(event.clientX - rect.left);
    mouseY.set(event.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    mouseX.set(-300);
    mouseY.set(-300);
  };

  const lightSpotlight = useMotionTemplate`radial-gradient(380px circle at ${mouseX}px ${mouseY}px, ${
    inverted ? 'rgba(255, 255, 255, 0.11)' : 'rgba(9, 9, 11, 0.055)'
  }, transparent 75%)`;

  const darkSpotlight = useMotionTemplate`radial-gradient(380px circle at ${mouseX}px ${mouseY}px, ${
    inverted ? 'rgba(9, 9, 11, 0.08)' : 'rgba(255, 255, 255, 0.075)'
  }, transparent 75%)`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.55, delay, ease: MONO_EASE }}
      whileHover={hoverLift ? { y: -4 } : undefined}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group relative overflow-hidden ${className}`}
    >
      <motion.div
        aria-hidden="true"
        style={{ background: lightSpotlight }}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 dark:hidden"
      />
      <motion.div
        aria-hidden="true"
        style={{ background: darkSpotlight }}
        className="pointer-events-none absolute inset-0 hidden opacity-0 transition-opacity duration-300 group-hover:opacity-100 dark:block"
      />
      {children}
    </motion.div>
  );
}

interface RevealLineProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function RevealLine({ children, delay = 0, className = '' }: RevealLineProps) {
  return (
    <span className={`block overflow-hidden ${className}`}>
      <motion.span
        className="block"
        initial={{ y: '105%', opacity: 0 }}
        animate={{ y: '0%', opacity: 1 }}
        transition={{ duration: 0.7, delay, ease: MONO_EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}
