import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [cursorVariant, setCursorVariant] = useState('default');

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { damping: 28, stiffness: 320, mass: 0.45 });
  const ringY = useSpring(mouseY, { damping: 28, stiffness: 320, mass: 0.45 });

  useEffect(() => {
    const mediaPointer = window.matchMedia('(pointer: fine) and (min-width: 1024px)');
    const mediaMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const updateCapability = () => {
      const canEnable = mediaPointer.matches && !mediaMotion.matches;
      setEnabled(canEnable);
      if (canEnable) {
        document.body.classList.add('custom-cursor-enabled');
      } else {
        document.body.classList.remove('custom-cursor-enabled');
      }
    };

    updateCapability();
    mediaPointer.addEventListener('change', updateCapability);
    mediaMotion.addEventListener('change', updateCapability);

    return () => {
      document.body.classList.remove('custom-cursor-enabled');
      mediaPointer.removeEventListener('change', updateCapability);
      mediaMotion.removeEventListener('change', updateCapability);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);

      const target = e.target;
      if (target instanceof Element) {
        if (target.closest('a, button, [data-cursor="pointer"]')) {
          setCursorVariant('pointer');
        } else if (target.closest('input, textarea')) {
          setCursorVariant('text');
        } else {
          setCursorVariant('default');
        }
      }
    };

    const handleLeave = () => setIsVisible(false);
    const handleEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
    };
  }, [enabled, isVisible, mouseX, mouseY]);

  if (!enabled || !isVisible) return null;

  const ringSize = cursorVariant === 'pointer' ? 44 : cursorVariant === 'text' ? 24 : 34;

  return (
    <div className="pointer-events-none fixed inset-0 z-[100] overflow-hidden" aria-hidden="true">
      {/* Soft trailing outer ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: ringSize,
          height: ringSize,
          borderColor:
            cursorVariant === 'pointer'
              ? 'rgba(34, 211, 238, 0.75)'
              : 'rgba(96, 165, 250, 0.45)',
          backgroundColor:
            cursorVariant === 'pointer'
              ? 'rgba(59, 130, 246, 0.1)'
              : 'rgba(59, 130, 246, 0)',
        }}
        transition={{ duration: 0.18 }}
        className="fixed left-0 top-0 rounded-full border backdrop-blur-[1px]"
      />

      {/* Precision center dot */}
      <motion.div
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: cursorVariant === 'pointer' ? 0.65 : 1,
        }}
        className="fixed left-0 top-0 h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.9)]"
      />
    </div>
  );
}
