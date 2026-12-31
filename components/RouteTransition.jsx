'use client';

import { useEffect, useLayoutEffect } from 'react';
import { motion, useAnimationControls } from 'framer-motion';
import { useMotionPref } from '@/lib/useMotionPref';

const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

/**
 * 普通跳转的入场：淡入 + 上移 24px。
 * 放在每个 page 里而不是 layout —— 拦截路由打开项目详情时，底层的列表页要保持挂载，
 * 才能让共享元素（layoutId）从卡片长成详情面板。用 key 重挂载会把这个前提打破。
 *
 * 首帧默认可见（initial={false}），挂载后才隐藏并播放入场：
 * 即使 hydration 失败或 JS 没跑起来，内容也不会停留在不可见状态。
 */
export default function RouteTransition({ children }) {
  const reduced = useMotionPref();
  const controls = useAnimationControls();

  useIsoLayoutEffect(() => {
    controls.set(reduced ? { opacity: 0 } : { opacity: 0, y: 24 });
    controls.start({
      opacity: 1,
      y: 0,
      transition: {
        duration: reduced ? 0.24 : 0.72,
        ease: [0.16, 1, 0.3, 1],
      },
    });
  }, [reduced, controls]);

  return (
    <motion.div initial={false} animate={controls}>
      {children}
    </motion.div>
  );
}
