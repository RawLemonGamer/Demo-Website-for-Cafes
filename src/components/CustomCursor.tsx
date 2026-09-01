import { useEffect, useState } from 'react';
import { motion, useSpring } from 'motion/react';

export default function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [cursorText, setCursorText] = useState('');
  const [cursorVariant, setCursorVariant] = useState<'default' | 'hover' | 'view' | 'taste' | 'button'>('default');

  const mouseX = useSpring(0, { stiffness: 450, damping: 30 });
  const mouseY = useSpring(0, { stiffness: 450, damping: 30 });
  const trailX = useSpring(0, { stiffness: 180, damping: 22 });
  const trailY = useSpring(0, { stiffness: 180, damping: 22 });

  useEffect(() => {
    // Disable on touch devices
    if (window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      trailX.set(e.clientX);
      trailY.set(e.clientY);
      if (!isVisible) setIsVisible(true);

      // Check contextual target
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const cursorTarget = target.closest('[data-cursor]') as HTMLElement | null;
      if (cursorTarget) {
        const type = cursorTarget.getAttribute('data-cursor');
        const text = cursorTarget.getAttribute('data-cursor-text') || '';
        if (type === 'view') {
          setCursorVariant('view');
          setCursorText(text || 'VIEW');
        } else if (type === 'taste') {
          setCursorVariant('taste');
          setCursorText(text || 'TASTE');
        } else if (type === 'button') {
          setCursorVariant('button');
          setCursorText('');
        } else {
          setCursorVariant('hover');
          setCursorText(text);
        }
      } else if (target.closest('button, a, input, select, textarea, [role="button"]')) {
        setCursorVariant('hover');
        setCursorText('');
      } else {
        setCursorVariant('default');
        setCursorText('');
      }
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [isVisible, mouseX, mouseY, trailX, trailY]);

  if (!isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[99999] overflow-hidden">
      {/* Trailing interactive ring */}
      <motion.div
        style={{
          x: trailX,
          y: trailY,
        }}
        animate={{
          scale: cursorVariant === 'view' || cursorVariant === 'taste' ? 2.4 : cursorVariant === 'button' ? 1.6 : cursorVariant === 'hover' ? 1.4 : 1,
          backgroundColor:
            cursorVariant === 'view' || cursorVariant === 'taste'
              ? 'rgba(139, 94, 60, 0.92)'
              : cursorVariant === 'hover'
              ? 'rgba(139, 94, 60, 0.15)'
              : 'transparent',
          borderColor: cursorVariant === 'default' ? 'rgba(139, 94, 60, 0.5)' : '#8B5E3C',
        }}
        transition={{ duration: 0.18, ease: "easeOut" }}
        className="absolute -left-4 -top-4 flex h-8 w-8 items-center justify-center rounded-full border border-[#8B5E3C]/50 backdrop-blur-[1px]"
      >
        {cursorText && (
          <span className="text-[7px] font-sans-clean font-bold tracking-[0.2em] text-[#0C0C0C] uppercase select-none">
            {cursorText}
          </span>
        )}
      </motion.div>

      {/* Center precise amber dot */}
      <motion.div
        style={{
          x: mouseX,
          y: mouseY,
        }}
        animate={{
          opacity: cursorVariant === 'view' || cursorVariant === 'taste' ? 0 : 1,
          scale: cursorVariant === 'hover' ? 0.6 : 1,
        }}
        className="absolute -left-1 -top-1 h-2 w-2 rounded-full bg-[#8B5E3C]"
      />
    </div>
  );
}
