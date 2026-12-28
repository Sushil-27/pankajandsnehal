import { motion } from 'framer-motion';

export function Bg1Section() {
  return (
    <section
      className="seamless-section relative w-full overflow-hidden"
      onContextMenu={(e) => e.preventDefault()}
      onDragStart={(e) => e.preventDefault()}
    >
      {/* Full-Width Seamless Bg1 Image */}
      <img
        src="/assets/Bg1.webp"
        alt="Wedding Invitation Invocation Background"
        loading="lazy"
        decoding="async"
        draggable={false}
        onDragStart={(e) => e.preventDefault()}
        className="seamless-bg-img"
      />

      {/* Sacred Ganpati, Name, Shlok, Title, Shubh, Date & Event shifted ~50px lower */}
      <div className="pointer-events-none absolute inset-x-0 top-[13%] bottom-[14%] z-10 flex flex-col items-center justify-start px-4 pt-[clamp(10px,2.5vw,32px)] text-center sm:top-[13.5%]">
        {/* 1. Ganpati.png */}
        <motion.img
          src="/assets/Ganpati.png"
          alt="Lord Ganesha"
          draggable={false}
          onDragStart={(e) => e.preventDefault()}
          initial={{ opacity: 0, y: 24, scale: 0.9 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="h-[clamp(62px,14.5vw,160px)] w-auto max-w-[28%] object-contain select-none drop-shadow-[0_8px_18px_rgba(122,28,28,0.16)]"
        />

        {/* 2. gapanti-name.png (clearly smaller than Shlok.png) */}
        <motion.img
          src="/assets/gapanti-name.png"
          alt="Shree Ganeshay Namah"
          draggable={false}
          onDragStart={(e) => e.preventDefault()}
          initial={{ opacity: 0, y: 20, scale: 0.94 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.3, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="mt-[clamp(2px,0.5vw,6px)] h-auto w-[29%] max-w-[288px] object-contain select-none sm:w-[27%] lg:w-[26%]"
        />

        {/* 3. Shlok.png (larger than gapanti-name.png) */}
        <motion.img
          src="/assets/Shlok.png"
          alt="Ganesh Shlok"
          draggable={false}
          onDragStart={(e) => e.preventDefault()}
          initial={{ opacity: 0, y: 20, scale: 0.94 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.4, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-[clamp(2px,0.5vw,6px)] h-auto w-[45%] max-w-[432px] object-contain select-none sm:w-[43%] lg:w-[40%]"
        />

        {/* 4. name-bg1.png (compact on mobile to stay inside borders, larger on desktop) */}
        <motion.img
          src="/assets/name-bg1.png"
          alt="Wedding Invitation Title"
          draggable={false}
          onDragStart={(e) => e.preventDefault()}
          initial={{ opacity: 0, y: 20, scale: 0.94 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.3, delay: 1.0, ease: [0.22, 1, 0.36, 1] }}
          className="mt-[clamp(2px,0.6vw,8px)] h-auto w-[76%] max-w-[320px] object-contain select-none sm:w-[76%] sm:max-w-[680px] lg:w-[80%] lg:max-w-[868px]"
        />

        {/* 5. Shubh1.png (~25% smaller) */}
        <motion.img
          src="/assets/Shubh1.png"
          alt="Shubh Vivah"
          draggable={false}
          onDragStart={(e) => e.preventDefault()}
          initial={{ opacity: 0, y: 22, scale: 0.92 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.4, delay: 1.3, ease: [0.22, 1, 0.36, 1] }}
          className="mt-[clamp(2px,0.5vw,6px)] h-auto w-[59%] max-w-[252px] object-contain select-none sm:w-[48%] sm:max-w-[437px] lg:w-[43%] lg:max-w-[503px]"
        />

        {/* 6. Date.png (+5% larger) */}
        <motion.img
          src="/assets/Date.png"
          alt="Wedding Date"
          draggable={false}
          onDragStart={(e) => e.preventDefault()}
          initial={{ opacity: 0, y: 20, scale: 0.94 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.3, delay: 1.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-[clamp(2px,0.4vw,6px)] h-auto w-[69%] max-w-[284px] object-contain select-none sm:w-[79%] sm:max-w-[761px] lg:w-[74%] lg:max-w-[853px]"
        />

        {/* 7. Event.png (shifted ~40px upwards) */}
        <motion.img
          src="/assets/Event.png"
          alt="Event Invitation Message"
          draggable={false}
          onDragStart={(e) => e.preventDefault()}
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 1.4, delay: 1.85, ease: [0.22, 1, 0.36, 1] }}
          className="mt-[-18px] h-auto w-[71%] max-w-[289px] object-contain select-none sm:w-[74%] sm:max-w-[693px] lg:w-[65%] lg:max-w-[806px]"
        />
      </div>
    </section>
  );
}
