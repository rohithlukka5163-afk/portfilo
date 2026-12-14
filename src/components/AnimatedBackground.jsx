import { motion, useScroll, useTransform } from 'framer-motion';

export default function AnimatedBackground() {
  const { scrollYProgress } = useScroll();
  const orbOneY = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const orbTwoY = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const orbThreeY = useTransform(scrollYProgress, [0, 1], [0, -90]);

  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#080808]"
      aria-hidden="true"
    >
      {/* Subtle masked architectural grid */}
      <div
        className="bg-grid-pattern absolute inset-0 opacity-70"
        style={{
          maskImage:
            'radial-gradient(ellipse 80% 70% at 50% 25%, #000 35%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 70% at 50% 25%, #000 35%, transparent 100%)',
        }}
      />

      {/* Electric Blue Ambient Aurora */}
      <motion.div
        style={{ y: orbOneY }}
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.22, 0.32, 0.22],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -left-32 -top-28 h-[34rem] w-[34rem] rounded-full bg-blue-600/30 blur-[140px]"
      />

      {/* Violet Deep Glow */}
      <motion.div
        style={{ y: orbTwoY }}
        animate={{
          scale: [1, 1.12, 1],
          opacity: [0.18, 0.28, 0.18],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1.5,
        }}
        className="absolute -right-24 top-1/4 h-[32rem] w-[32rem] rounded-full bg-violet-600/25 blur-[150px]"
      />

      {/* Subtle Cyan Lower Accent */}
      <motion.div
        style={{ y: orbThreeY }}
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.14, 0.22, 0.14],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 3,
        }}
        className="absolute bottom-[-12rem] left-1/3 h-[28rem] w-[28rem] rounded-full bg-cyan-500/20 blur-[140px]"
      />
    </div>
  );
}
