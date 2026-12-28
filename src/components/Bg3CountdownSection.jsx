import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Mangalashtak Lagna: Saturday, 30 January 2027, 6:52 PM IST
const TARGET_TIME = new Date('2027-01-30T18:52:00+05:30').getTime();

function computeTimeLeft() {
  const diff = TARGET_TIME - Date.now();
  if (diff <= 0) {
    return { expired: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  return {
    expired: false,
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function FlipUnit({ value, labelHi, labelEn }) {
  const formatted = String(value).padStart(2, '0');

  return (
    <div className="flex flex-col items-center">
      {/* Realistic Split-Flip Card Box (compact) */}
      <div className="relative flex h-[clamp(46px,12vw,68px)] w-[clamp(48px,13vw,72px)] items-center justify-center overflow-hidden rounded-xl border border-[#C59B43]/80 bg-gradient-to-b from-[#7A1C1C] via-[#661515] to-[#4e0e0e] shadow-[0_8px_18px_-8px_rgba(62,12,12,0.55),inset_0_1px_0_rgba(255,236,184,0.35)]">
        {/* Subtle top gloss highlight */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/12 to-transparent"
          aria-hidden="true"
        />

        {/* Realistic center split hinge line */}
        <div
          className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-black/35 shadow-[0_1px_0_rgba(255,230,175,0.16)]"
          aria-hidden="true"
        />

        {/* Tiny side brass rivets */}
        <span
          className="pointer-events-none absolute top-1/2 left-1.5 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-[#E7CB83]/60"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute top-1/2 right-1.5 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-[#E7CB83]/60"
          aria-hidden="true"
        />

        {/* Animated Digit in Poppins */}
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={formatted}
            initial={{ opacity: 0, y: -12, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.92 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 font-poppins text-[clamp(20px,5.2vw,30px)] leading-none font-semibold tabular-nums text-[#FFF2CF] drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]"
          >
            {formatted}
          </motion.span>
        </AnimatePresence>
      </div>

      {/* Labels with generous vertical breathing room */}
      <span className="mt-2 font-laila text-[clamp(11px,2.8vw,14px)] font-semibold leading-snug text-[#7A1C1C]">
        {labelHi}
      </span>
      <span className="mt-0.5 font-poppins text-[clamp(8.5px,2vw,10px)] font-medium leading-none tracking-[0.14em] text-[#1f5c5b] uppercase">
        {labelEn}
      </span>
    </div>
  );
}

export function Bg3CountdownSection() {
  const [timeLeft, setTimeLeft] = useState(computeTimeLeft);

  useEffect(() => {
    const id = setInterval(() => {
      setTimeLeft(computeTimeLeft());
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="countdown"
      className="seamless-section relative w-full overflow-hidden"
      onContextMenu={(e) => e.preventDefault()}
      onDragStart={(e) => e.preventDefault()}
    >
      {/* Full-Width Seamless Bg3 Image */}
      <img
        src="/assets/Bg3.webp"
        alt="Wedding Countdown Background"
        loading="lazy"
        decoding="async"
        draggable={false}
        onDragStart={(e) => e.preventDefault()}
        className="seamless-bg-img"
      />

      {/* Centered Compact Countdown Overlay — shifted upward above couple illustration */}
      <div className="absolute inset-0 z-10 flex items-center justify-center px-5 pb-12 text-base leading-normal sm:px-8 sm:pb-20">
        <motion.div
          initial={{ opacity: 0, y: 22, scale: 0.94 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="relative -mt-[24px] w-[88%] max-w-[440px] rounded-[24px] border-2 border-[#C59B43]/80 bg-[#FAF4E8]/90 px-4 py-5 text-center shadow-[0_18px_40px_-14px_rgba(62,12,12,0.42),inset_0_0_0_4px_rgba(255,252,245,0.88),inset_0_0_0_5px_rgba(197,155,67,0.45)] backdrop-blur-md sm:-mt-[32px] sm:px-7 sm:py-6"
        >
          {/* Decorative top pill */}
          <span className="inline-flex items-center justify-center rounded-full border border-[#C59B43]/65 bg-[#7A1C1C]/10 px-4 py-1.5 font-laila text-[11.5px] font-semibold leading-normal text-[#7A1C1C] sm:text-[12.5px]">
            ॥ शुभ विवाह प्रतीक्षा ॥
          </span>

          <h2 className="mt-3 font-laila text-[clamp(18px,4.5vw,26px)] font-bold leading-snug text-[#7A1C1C]">
            मंगल बेला में शेष समय
          </h2>
          <p className="mt-1 font-poppins text-[clamp(9.5px,2.2vw,11.5px)] font-medium leading-relaxed tracking-[0.12em] text-[#947027] uppercase">
            30 January 2027 • 06:52 PM IST
          </p>

          {/* Subtle golden diamond divider */}
          <div className="mx-auto my-3.5 flex max-w-[160px] items-center justify-center gap-2.5" aria-hidden="true">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#C59B43]" />
            <span className="h-1.5 w-1.5 rotate-45 border border-[#C59B43] bg-[#7A1C1C]" />
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#C59B43]" />
          </div>

          {timeLeft.expired ? (
            <div className="rounded-xl border border-[#C59B43]/60 bg-[#7A1C1C]/10 px-4 py-5">
              <p className="font-laila text-lg font-bold leading-snug text-[#7A1C1C] sm:text-xl">
                ॥ शुभविवाह संपन्न एवं मंगलमय ॥
              </p>
              <p className="mt-1.5 font-poppins text-[11px] leading-relaxed tracking-widest text-[#1f5c5b] uppercase">
                With blessings &amp; love • Pankaj weds Snehal
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-4 items-center justify-items-center gap-2 sm:gap-3">
              <FlipUnit value={timeLeft.days} labelHi="दिन" labelEn="Days" />
              <FlipUnit value={timeLeft.hours} labelHi="घंटे" labelEn="Hours" />
              <FlipUnit value={timeLeft.minutes} labelHi="मिनट" labelEn="Mins" />
              <FlipUnit value={timeLeft.seconds} labelHi="सेकंड" labelEn="Secs" />
            </div>
          )}

          <p className="mt-4 font-laila text-[clamp(11px,2.5vw,13px)] font-medium leading-relaxed text-[#4f2f29]">
            आपके स्नेहिल आगमन एवं शुभाशीर्वाद की प्रतीक्षा में...
          </p>
        </motion.div>
      </div>
    </section>
  );
}
