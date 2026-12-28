import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Navigation, X } from 'lucide-react';

const HOME_GROUP = {
  id: 'home-events',
  buttonLabel: 'निज निवासस्थान',
  buttonSub: 'View Home Location',
  mapsUrl: 'https://maps.app.goo.gl/84HzCoaCXy8j84gS8',
  accent: 'maroon',
  cards: [
    { id: 1, src: '/assets/1.png', alt: 'Home Event 1' },
    { id: 2, src: '/assets/2.png', alt: 'Home Event 2' },
    { id: 3, src: '/assets/3.png', alt: 'Home Event 3' },
    { id: 4, src: '/assets/4.png', alt: 'Home Event 4' },
    { id: 5, src: '/assets/5.png', alt: 'Home Event 5' },
  ],
};

const VENUE_GROUP = {
  id: 'venue-events',
  buttonLabel: 'विवाहस्थान',
  buttonSub: 'View Venue Location',
  mapsUrl: 'https://maps.app.goo.gl/UzMbULMTsesAmpjRA',
  accent: 'teal',
  cards: [
    { id: 6, src: '/assets/6.png', alt: 'Wedding Event 6' },
    { id: 7, src: '/assets/7.png', alt: 'Wedding Event 7' },
    { id: 8, src: '/assets/8.png', alt: 'Wedding Event 8' },
    { id: 9, src: '/assets/9.png', alt: 'Wedding Event 9' },
    { id: 10, src: '/assets/10.png', alt: 'Wedding Event 10' },
    { id: 11, src: '/assets/11.png', alt: 'Wedding Event 11' },
  ],
};

function LocationButton({ group, className = '' }) {
  const isTeal = group.accent === 'teal';

  return (
    <a
      href={group.mapsUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2.5 rounded-full border border-[#E7CB83] px-7 py-3 text-[#FFF4D6] shadow-[0_10px_24px_-8px_rgba(0,0,0,0.3)] transition-transform duration-200 hover:-translate-y-0.5 active:scale-95 ${
        isTeal
          ? 'bg-gradient-to-b from-[#1f5c5b] to-[#154241]'
          : 'bg-gradient-to-b from-[#7A1C1C] to-[#561111]'
      } ${className}`}
    >
      <Navigation className="h-4 w-4 text-[#E7CB83]" />
      <span className="font-devanagari text-base font-semibold">{group.buttonLabel}</span>
      <span className="opacity-50">|</span>
      <span className="font-serif-en text-[11px] font-semibold tracking-[0.14em] uppercase text-[#E7CB83]">
        {group.buttonSub}
      </span>
    </a>
  );
}

/* Desktop: Compact full-viewport band (NO huge blank space). Intercepts wheel scrolling to slide 1 card per scroll from right -> left until card 5 is fully visible, then lets the page scroll naturally. */
function DesktopHorizontalGroup({ group, onSelect }) {
  const sectionRef = useRef(null);
  const viewportRef = useRef(null);
  const contentRef = useRef(null);
  const wheelLockRef = useRef(false);
  const [step, setStep] = useState(0);
  const [maxShift, setMaxShift] = useState(0);
  const [cardStep, setCardStep] = useState(380);

  const totalCards = group.cards.length;
  // Number of clicks/scrolls needed so each scroll brings 1 card in from the right until card 5 is fully in frame
  const maxSteps = Math.max(1, Math.ceil(maxShift / Math.max(1, cardStep)));

  useEffect(() => {
    const measure = () => {
      if (!viewportRef.current || !contentRef.current) return;
      const vw = viewportRef.current.clientWidth;
      const sw = contentRef.current.scrollWidth;
      const firstCard = contentRef.current.querySelector('button');
      const oneCard = firstCard ? firstCard.offsetWidth + 28 : 380;
      setCardStep(oneCard);
      const shift = Math.max(0, sw - vw + 48);
      setMaxShift(shift);
    };

    measure();
    const ro = new ResizeObserver(measure);
    if (viewportRef.current) ro.observe(viewportRef.current);
    if (contentRef.current) ro.observe(contentRef.current);
    window.addEventListener('resize', measure);

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  // Clamp step if viewport resizes
  useEffect(() => {
    setStep((s) => Math.min(s, maxSteps));
  }, [maxSteps]);

  // Intercept vertical wheel when this section fills the viewport so cards slide 1-by-1 before page scrolls past
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const handleWheel = (e) => {
      if (window.innerWidth < 768 || maxShift <= 0) return;

      const rect = el.getBoundingClientRect();
      // Only engage when the section is actively centered in the viewport
      const inView = rect.top <= 100 && rect.bottom >= window.innerHeight - 100;
      if (!inView) return;

      const delta = e.deltaY;
      if (Math.abs(delta) < 8) return;

      // Scrolling down while not yet at the 5th card
      if (delta > 0 && step < maxSteps) {
        e.preventDefault();
        if (wheelLockRef.current) return;
        wheelLockRef.current = true;
        setStep((prev) => Math.min(prev + 1, maxSteps));
        setTimeout(() => {
          wheelLockRef.current = false;
        }, 380);
        return;
      }

      // Scrolling up while not yet back at the 1st card
      if (delta < 0 && step > 0) {
        e.preventDefault();
        if (wheelLockRef.current) return;
        wheelLockRef.current = true;
        setStep((prev) => Math.max(prev - 1, 0));
        setTimeout(() => {
          wheelLockRef.current = false;
        }, 380);
      }
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, [step, maxSteps, maxShift]);

  const currentX = -Math.min(maxShift, step * cardStep);

  return (
    <div
      ref={sectionRef}
      className="relative hidden min-h-[86svh] w-full flex-col items-center justify-center overflow-hidden py-10 md:flex"
    >
      <div ref={viewportRef} className="relative w-full overflow-hidden py-3">
        <motion.div
          ref={contentRef}
          animate={{ x: currentX }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex w-max items-center gap-7 px-8 will-change-transform"
        >
          {group.cards.map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => onSelect({ card, group })}
              onContextMenu={(e) => e.preventDefault()}
              onDragStart={(e) => e.preventDefault()}
              className="group relative w-[clamp(300px,28vw,390px)] shrink-0 overflow-hidden rounded-3xl border-2 border-[#C59B43]/55 bg-[#FFFDF8] p-0 shadow-[0_18px_40px_-14px_rgba(78,15,15,0.32)] transition-transform duration-300 hover:-translate-y-2 hover:shadow-[0_24px_48px_-14px_rgba(78,15,15,0.42)] active:scale-[0.98] cursor-pointer"
            >
              <img
                src={card.src}
                alt={card.alt}
                loading="lazy"
                decoding="async"
                draggable={false}
                onDragStart={(e) => e.preventDefault()}
                className="block aspect-[4/5] w-full object-cover select-none"
              />
            </button>
          ))}
        </motion.div>
      </div>

      {/* Sleek Step Controls + Progress Dots + Location Button directly below cards */}
      <div className="mt-5 flex flex-wrap items-center justify-center gap-4 px-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setStep((prev) => Math.max(prev - 1, 0))}
            disabled={step === 0}
            aria-label="Previous card"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C59B43]/70 bg-[#FAF4E8] text-[#7A1C1C] shadow-sm transition hover:bg-[#7A1C1C] hover:text-[#FAF4E8] disabled:opacity-35 disabled:hover:bg-[#FAF4E8] disabled:hover:text-[#7A1C1C] cursor-pointer disabled:cursor-not-allowed"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="flex items-center gap-1.5 px-1" aria-label={`Card position ${step + 1} of ${maxSteps + 1}`}>
            {Array.from({ length: maxSteps + 1 }).map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setStep(i)}
                aria-label={`Slide to step ${i + 1}`}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  i === step
                    ? group.accent === 'teal'
                      ? 'w-6 bg-[#1f5c5b]'
                      : 'w-6 bg-[#7A1C1C]'
                    : 'w-2 bg-[#C59B43]/45 hover:bg-[#C59B43]'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => setStep((prev) => Math.min(prev + 1, maxSteps))}
            disabled={step >= maxSteps}
            aria-label="Next card"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C59B43]/70 bg-[#FAF4E8] text-[#7A1C1C] shadow-sm transition hover:bg-[#7A1C1C] hover:text-[#FAF4E8] disabled:opacity-35 disabled:hover:bg-[#FAF4E8] disabled:hover:text-[#7A1C1C] cursor-pointer disabled:cursor-not-allowed"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <LocationButton group={group} />
      </div>

      <p className="mt-2 font-serif-en text-[11px] tracking-[0.18em] text-[#947027] uppercase opacity-80">
        Scroll to slide ({Math.min(totalCards, step + 3)} / {totalCards})
      </p>
    </div>
  );
}

/* Mobile: Full-width cards rising smoothly from bottom one-by-one on scroll */
function MobileVerticalGroup({ group, onSelect }) {
  return (
    <div className="flex w-full flex-col items-center gap-5 px-3 md:hidden">
      {group.cards.map((card) => (
        <motion.button
          key={card.id}
          type="button"
          onClick={() => onSelect({ card, group })}
          initial={{ opacity: 0, y: 72, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          onContextMenu={(e) => e.preventDefault()}
          onDragStart={(e) => e.preventDefault()}
          className="relative w-full overflow-hidden rounded-3xl border-2 border-[#C59B43]/55 bg-[#FFFDF8] p-0 shadow-[0_14px_30px_-12px_rgba(78,15,15,0.32)] active:scale-[0.98]"
        >
          <img
            src={card.src}
            alt={card.alt}
            loading="lazy"
            decoding="async"
            draggable={false}
            onDragStart={(e) => e.preventDefault()}
            className="block aspect-[4/5] w-full object-cover select-none"
          />
        </motion.button>
      ))}

      {/* Location button directly below cards */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.45 }}
        className="mt-2 mb-6 flex w-full justify-center"
      >
        <LocationButton group={group} className="w-full max-w-[340px]" />
      </motion.div>
    </div>
  );
}

export function EventCardsSection() {
  const [selected, setSelected] = useState(null);

  return (
    <section
      id="events"
      className="relative w-full overflow-x-clip bg-gradient-to-b from-[#faf4e8] via-[#f4ead8] to-[#faf4e8] py-10 md:py-0"
    >
      {/* Main Section Title */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.45 }}
        className="mx-auto px-5 pt-8 pb-4 text-center md:pt-14 md:pb-2"
      >
        <h2 className="font-devanagari-display text-3xl text-[#7A1C1C] sm:text-4xl">
          ।। मांगलिक कार्यक्रम ।।
        </h2>
        <div className="mx-auto mt-3 h-px w-28 bg-gradient-to-r from-transparent via-[#C59B43] to-transparent" />
      </motion.div>

      {/* Group 1: Home Cards (1.png - 5.png) + Home Location Button below */}
      <DesktopHorizontalGroup group={HOME_GROUP} onSelect={setSelected} />
      <MobileVerticalGroup group={HOME_GROUP} onSelect={setSelected} />

      {/* Subtle gold divider between Home & Venue groups */}
      <div
        className="mx-auto my-6 flex max-w-xs items-center justify-center gap-3 px-4 md:my-2"
        aria-hidden="true"
      >
        <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#C59B43]" />
        <span className="h-2 w-2 rotate-45 border border-[#C59B43] bg-[#FAF4E8]" />
        <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#C59B43]" />
      </div>

      {/* Group 2: Venue Cards (6.png - 10.png) + Venue Location Button below */}
      <DesktopHorizontalGroup group={VENUE_GROUP} onSelect={setSelected} />
      <MobileVerticalGroup group={VENUE_GROUP} onSelect={setSelected} />

      {/* Click-to-View Full Card Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            key="card-lightbox-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/78 p-4 backdrop-blur-sm"
          >
            <motion.div
              key="card-lightbox-content"
              initial={{ opacity: 0, scale: 0.92, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 10 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md overflow-hidden rounded-3xl border border-[#C59B43]/70 bg-[#FFFDF8] p-2.5 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close card preview"
                className="absolute top-4 right-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm transition hover:bg-black/80 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <img
                src={selected.card.src}
                alt={selected.card.alt}
                draggable={false}
                onDragStart={(e) => e.preventDefault()}
                className="block aspect-[4/5] w-full rounded-2xl object-cover select-none"
              />

              <LocationButton group={selected.group} className="mt-2.5 w-full rounded-xl" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
