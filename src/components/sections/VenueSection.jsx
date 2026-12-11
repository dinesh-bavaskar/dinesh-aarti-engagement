import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, ExternalLink, MapPin, Navigation } from 'lucide-react';
import FloralDivider from '../floral/FloralDivider';
import { INVITATION_DATA } from '../../data/invitationData';

export default function VenueSection() {
  const { venue } = INVITATION_DATA;
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(venue.fullAddress);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="venue-section"
      className="relative z-10 py-16 sm:py-24 px-4 overflow-hidden"
    >
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-10"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#cfa553]/45 bg-[#fffdf8]/80 px-4 py-1 text-[11px] font-display tracking-[0.24em] uppercase text-[#8b6624]">
            <MapPin className="h-3.5 w-3.5 text-[#b88d40]" />
            Venue &amp; Directions
          </span>
          <h2 className="mt-3 font-script text-5xl sm:text-6xl text-[#311f3d]">
            Sacred Venue
          </h2>
          <FloralDivider />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.85 }}
          className="ivory-card-paper relative rounded-[30px] border border-[#cfa553]/55 p-5 sm:p-8 md:p-10 shadow-[0_22px_60px_rgba(74,45,95,0.16)] overflow-hidden"
        >
          <div className="text-center max-w-2xl mx-auto mb-7">
            {/* Animated Pulsing Pin Ripple */}
            <div className="relative mx-auto mb-4 h-12 w-12 flex items-center justify-center">
              <motion.span
                aria-hidden="true"
                animate={{ scale: [1, 1.85], opacity: [0.55, 0] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
                className="absolute inset-0 rounded-full border-2 border-[#b480d6]"
              />
              <motion.span
                aria-hidden="true"
                animate={{ scale: [1, 1.55], opacity: [0.45, 0] }}
                transition={{ duration: 2.2, delay: 0.7, repeat: Infinity, ease: 'easeOut' }}
                className="absolute inset-0 rounded-full border border-[#cfa553]"
              />
              <motion.div
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                className="relative h-12 w-12 rounded-full bg-gradient-to-br from-[#efe3fa] to-[#dec4f2] flex items-center justify-center text-[#683a87] shadow-sm"
              >
                <MapPin className="h-5 w-5" />
              </motion.div>
            </div>

            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#311f3d] leading-snug">
              {venue.nameLine1}
            </h3>
            <p className="mt-1 font-serif text-xl sm:text-2xl font-medium text-[#563d67]">
              {venue.nameLine2}
            </p>
          </div>

          {/* Embedded Interactive Google Maps */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="relative rounded-2xl border-2 border-[#cfa553]/45 overflow-hidden bg-[#f1e9f7] shadow-inner h-[280px] sm:h-[360px]"
          >
            <iframe
              title="Engagement Venue Google Map"
              src={venue.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full border-0"
              allowFullScreen
            />
          </motion.div>

          {/* Action Buttons */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <motion.a
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              href={venue.mapsQueryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#cfa553]/75 bg-gradient-to-r from-[#fffcf6] via-[#f6ead7] to-[#fffcf6] px-6 py-3 text-xs font-display font-semibold tracking-[0.18em] uppercase text-[#311f3d] shadow-sm hover:shadow-md transition-all"
            >
              <Navigation className="h-4 w-4 text-[#8b6624]" />
              <span>Open in Google Maps</span>
              <ExternalLink className="h-3.5 w-3.5 opacity-75" />
            </motion.a>

            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              type="button"
              onClick={handleCopyAddress}
              className="inline-flex items-center gap-2 rounded-full border border-[#aa78ce]/55 bg-[#f4ebfc]/90 px-5 py-3 text-xs font-display tracking-[0.16em] uppercase text-[#5c3678] shadow-sm hover:bg-[#ebdcf9] transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[#59755f]" />
                  <span>Address Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  <span>Copy Address</span>
                </>
              )}
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
