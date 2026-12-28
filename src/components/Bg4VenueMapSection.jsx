import { motion } from 'framer-motion';
import { MapPin, Navigation } from 'lucide-react';

const VENUE_MAPS_LINK = 'https://maps.app.goo.gl/Hhe7EV3PjeHiwtBC8';
const VENUE_EMBED_URL =
  'https://maps.google.com/maps?q=Garve%20Lawns%2C%20Near%20Nashik%20Phata%20Flyover%2C%20Pimple%20Gurav%2C%20Pimpri-Chinchwad%2C%20Maharashtra%20411061&t=&z=15&ie=UTF8&iwloc=&output=embed';

export function Bg4VenueMapSection() {
  return (
    <section
      id="venue-map"
      className="seamless-section relative w-full overflow-hidden"
      onContextMenu={(e) => e.preventDefault()}
      onDragStart={(e) => e.preventDefault()}
    >
      {/* Full-Width Seamless bg4.png */}
      <img
        src="/assets/bg4.webp"
        alt="Wedding Venue Map Background"
        loading="lazy"
        decoding="async"
        draggable={false}
        onDragStart={(e) => e.preventDefault()}
        className="seamless-bg-img"
      />

      {/* Centered Venue Map neatly framed inside the scalloped Mughal arch */}
      <div className="absolute inset-0 z-10 flex items-center justify-center text-base leading-normal">
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.94 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="flex w-[36%] min-w-[148px] max-w-[460px] flex-col items-center rounded-2xl border border-[#C59B43]/60 bg-[#FAF4E8]/90 px-2.5 py-2.5 text-center shadow-[0_14px_32px_-12px_rgba(78,15,15,0.28)] backdrop-blur-sm sm:rounded-3xl sm:px-5 sm:py-5"
        >
          {/* Compact Header */}
          <span className="inline-flex items-center gap-1 rounded-full border border-[#C59B43]/60 bg-[#7A1C1C]/10 px-2.5 py-0.5 font-laila text-[clamp(8px,1.1vw,12px)] font-semibold leading-normal text-[#7A1C1C]">
            <MapPin className="h-[clamp(9px,1.2vw,14px)] w-[clamp(9px,1.2vw,14px)]" />
            विवाहस्थान
          </span>

          <h2 className="mt-1 font-laila text-[clamp(10px,1.7vw,22px)] font-bold leading-snug text-[#7A1C1C]">
            गार्वे लॉन्स, पिंपले गुरव
          </h2>

          <p className="mt-0.5 hidden font-poppins text-[clamp(8px,0.9vw,11px)] leading-relaxed text-[#5c3d34] sm:block">
            Near Nashik Phata Flyover, Krantinagar, Pimple Gurav, Pimpri-Chinchwad - 411061
          </p>

          {/* Embedded Google Map */}
          <div className="mt-2 w-full overflow-hidden rounded-xl border border-[#C59B43]/65 bg-[#e8ecea] shadow-inner sm:mt-3 sm:rounded-2xl">
            <iframe
              title="Wedding Venue — Garve Lawns"
              src={VENUE_EMBED_URL}
              width="100%"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-[clamp(78px,16vw,230px)] w-full border-0"
              allowFullScreen
            />
          </div>

          {/* Direct Google Maps Button */}
          <a
            href={VENUE_MAPS_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-[#E7CB83] bg-gradient-to-b from-[#7A1C1C] to-[#561111] px-2.5 py-1.5 text-[#FFF4D6] shadow-md transition-transform duration-200 hover:-translate-y-0.5 active:scale-95 sm:mt-3 sm:rounded-xl sm:px-4 sm:py-2.5"
          >
            <Navigation className="h-[clamp(10px,1.2vw,15px)] w-[clamp(10px,1.2vw,15px)] shrink-0 text-[#E7CB83]" />
            <span className="font-poppins text-[clamp(8px,1vw,12px)] font-semibold leading-none tracking-[0.08em] uppercase">
              Open in Google Maps
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
