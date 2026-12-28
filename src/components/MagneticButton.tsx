import React from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import gsap from 'gsap';

export const ARCH_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const ARCH_SPRING = { type: 'spring' as const, stiffness: 395, damping: 27 };

interface MagneticProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
  maxX?: number;
  maxY?: number;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  ariaLabel?: string;
  type?: 'button' | 'submit' | 'reset';
}

export function MagneticButton({
  children,
  className = '',
  strength = 0.18,
  maxX = 7,
  maxY = 5,
  onClick,
  ariaLabel,
  type = 'button',
}: MagneticProps) {
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mx = useSpring(x, ARCH_SPRING);
  const my = useSpring(y, ARCH_SPRING);

  return (
    <motion.button
      type={type}
      aria-label={ariaLabel}
      onClick={onClick}
      onPointerMove={(event) => {
        if (reduced || event.pointerType !== 'mouse') return;
        const r = event.currentTarget.getBoundingClientRect();
        x.set(gsap.utils.clamp(-maxX, maxX, (event.clientX - r.left - r.width / 2) * strength));
        y.set(gsap.utils.clamp(-maxY, maxY, (event.clientY - r.top - r.height / 2) * strength));
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
      style={reduced ? undefined : { x: mx, y: my }}
      whileTap={reduced ? undefined : { scale: 0.96 }}
      transition={ARCH_SPRING}
      className={className}
    >
      {children}
    </motion.button>
  );
}

interface MagneticLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  ariaLabel?: string;
  external?: boolean;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

export function MagneticLink({
  href,
  children,
  className = '',
  ariaLabel,
  external = false,
  onClick,
}: MagneticLinkProps) {
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mx = useSpring(x, ARCH_SPRING);
  const my = useSpring(y, ARCH_SPRING);

  return (
    <motion.a
      href={href}
      aria-label={ariaLabel}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      onClick={onClick}
      onPointerMove={(event) => {
        if (reduced || event.pointerType !== 'mouse') return;
        const r = event.currentTarget.getBoundingClientRect();
        x.set(gsap.utils.clamp(-7, 7, (event.clientX - r.left - r.width / 2) * 0.18));
        y.set(gsap.utils.clamp(-5, 5, (event.clientY - r.top - r.height / 2) * 0.18));
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
      style={reduced ? undefined : { x: mx, y: my }}
      whileTap={reduced ? undefined : { scale: 0.96 }}
      transition={ARCH_SPRING}
      className={className}
    >
      {children}
    </motion.a>
  );
}

export function Reveal({
  children,
  i = 0,
  className = '',
}: {
  children: React.ReactNode;
  i?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some', margin: '24px' }}
      transition={{ duration: reduced ? 0 : 0.62, delay: reduced ? 0 : i * 0.09, ease: ARCH_EASE }}
    >
      {children}
    </motion.div>
  );
}
