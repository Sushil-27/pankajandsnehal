import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export function HeroMainSection() {
  const sectionRef = useRef(null);
  const bgImgRef = useRef(null);
  const [bgLoaded, setBgLoaded] = useState(false);

  // If image is already cached & decoded before React attaches onLoad
  useEffect(() => {
    const img = bgImgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setBgLoaded(true);
    }
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Parallax: text travels down near the temple top, then slowly vanishes past half of the image
  // Because this is scroll-linked via useTransform, scrolling back to top restores the names smoothly.
  const textY = useTransform(scrollYProgress, [0, 0.62], ['0%', '68%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.36, 0.54, 0.66], [1, 0.96, 0.38, 0]);
  const textScale = useTransform(scrollYProgress, [0, 0.62], [1, 0.95]);

  return (
    <section
      ref={sectionRef}
      className="seamless-section relative w-full overflow-hidden"
      onContextMenu={(e) => e.preventDefault()}
      onDragStart={(e) => e.preventDefault()}
    >
      {/* Full-Width Main Background Image */}
      <img
        ref={bgImgRef}
        src="/assets/Bg_main.webp"
        alt="Pankaj weds Snehal"
        loading="eager"
        decoding="async"
        draggable={false}
        onLoad={() => setBgLoaded(true)}
        onError={() => setBgLoaded(true)}
        onDragStart={(e) => e.preventDefault()}
        className="seamless-bg-img"
      />

      {/* Upper Sky-to-Temple Region — keeps text smoothly dissolving near the temple top */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-10 flex h-[66%] flex-col items-center justify-start overflow-hidden pt-[6%] sm:pt-[7%]"
        style={{
          WebkitMaskImage:
            'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 74%, rgba(0,0,0,0) 99%)',
          maskImage:
            'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 74%, rgba(0,0,0,0) 99%)',
        }}
      >
        <motion.div
          style={{
            y: textY,
            opacity: textOpacity,
            scale: textScale,
          }}
          className="flex flex-col items-center justify-center px-4 text-center will-change-transform"
        >
          {/* 1. Groom Name: Pankaj1.png (~10% larger) */}
          <motion.img
            src="/assets/Pankaj1.png"
            alt="Pankaj"
            draggable={false}
            onDragStart={(e) => e.preventDefault()}
            initial={{ opacity: 0, y: -22, scale: 0.92 }}
            animate={
              bgLoaded ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: -22, scale: 0.92 }
            }
            transition={{ duration: 1.4, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="h-[clamp(62px,16.4vw,175px)] w-auto max-w-[96%] object-contain select-none drop-shadow-[0_4px_14px_rgba(255,255,255,0.28)]"
          />

          {/* 2. Sang: Sang.png (~10% larger, still gracefully smaller than the names) */}
          <motion.img
            src="/assets/Sang.png"
            alt="Sang"
            draggable={false}
            onDragStart={(e) => e.preventDefault()}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={bgLoaded ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={{ duration: 1.2, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="my-[clamp(6px,1.6vw,20px)] h-[clamp(36px,9.8vw,105px)] w-auto max-w-[54%] object-contain select-none drop-shadow-[0_3px_10px_rgba(255,255,255,0.25)]"
          />

          {/* 3. Bride Name: Snehal1.png (visually matched glyph size to Pankaj1.png) */}
          <motion.img
            src="/assets/Snehal1.png"
            alt="Snehal"
            draggable={false}
            onDragStart={(e) => e.preventDefault()}
            initial={{ opacity: 0, y: 22, scale: 0.92 }}
            animate={
              bgLoaded ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 22, scale: 0.92 }
            }
            transition={{ duration: 1.4, delay: 2.0, ease: [0.22, 1, 0.36, 1] }}
            className="h-[clamp(78px,20.6vw,220px)] w-auto max-w-[99%] object-contain select-none drop-shadow-[0_4px_14px_rgba(255,255,255,0.28)]"
          />

          {/* 4. Shubh: Shubh.png (+10% larger) */}
          <motion.img
            src="/assets/Shubh.png"
            alt="Shubh Vivah"
            draggable={false}
            onDragStart={(e) => e.preventDefault()}
            initial={{ opacity: 0, y: 26, scale: 0.9 }}
            animate={
              bgLoaded ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 26, scale: 0.9 }
            }
            transition={{ duration: 1.6, delay: 2.9, ease: [0.22, 1, 0.36, 1] }}
            className="mt-[clamp(16px,4vw,48px)] h-[clamp(46px,12.1vw,130px)] w-auto max-w-[90%] object-contain select-none drop-shadow-[0_4px_14px_rgba(255,255,255,0.25)]"
          />
        </motion.div>
      </div>
    </section>
  );
}
