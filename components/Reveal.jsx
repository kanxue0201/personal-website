'use client';

import { useEffect, useLayoutEffect, useRef } from 'react';
import { motion, useAnimationControls, useInView } from 'framer-motion';
import { useMotionPref } from '@/lib/useMotionPref';

const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

/**
 * 进入视口的统一入场：opacity 0→1，translateY 24px→0。
 * 错峰用 delay 传进来（子元素按 80ms 递增），比 variants 好读也好调。
 * IntersectionObserver 由 framer 的 useInView 负责，不额外挂 scroll 监听。
 *
 * 首帧默认可见（initial={false}），挂载后才隐藏并等待进入视口：
 * 即使 hydration 失败，各区块也不会停留在不可见状态。
 */
export default function Reveal({
  children,
  delay = 0,
  y = 24,
  className,
  as = 'div',
  style,
}) {
  const reduced = useMotionPref();
  const controls = useAnimationControls();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -12% 0px' });
  const Tag = motion[as] || motion.div;

  useIsoLayoutEffect(() => {
    controls.set(reduced ? { opacity: 1, y: 0 } : { opacity: 0, y });
  }, [reduced, y, controls]);

  useEffect(() => {
    if (reduced || !inView) return;
    controls.start({
      opacity: 1,
      y: 0,
      transition: { duration: 0.72, delay, ease: [0.16, 1, 0.3, 1] },
    });
  }, [inView, reduced, delay, controls]);

  if (reduced) {
    return (
      <Tag className={className} style={style}>
        {children}
      </Tag>
    );
  }

  return (
    <Tag
      ref={ref}
      className={className}
      style={style}
      initial={false}
      animate={controls}
    >
      {children}
    </Tag>
  );
}
