import { motion, useScroll, useSpring } from 'motion/react';

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="fixed top-0 left-0 right-0 z-[100] h-[2px] pointer-events-none">
      <motion.div
        className="h-full bg-gradient-to-r from-[#8B5E3C] via-[#A6734B] to-[#F5F2ED] origin-left shadow-[0_0_8px_rgba(139,94,60,0.6)]"
        style={{ scaleX }}
      />
    </div>
  );
}
