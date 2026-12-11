import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Calendar, CalendarPlus, Clock, Sparkles } from 'lucide-react';
import FloralDivider from '../floral/FloralDivider';
import { INVITATION_DATA } from '../../data/invitationData';

gsap.registerPlugin(ScrollTrigger);

function getTimeRemaining(targetIso) {
  const target = new Date(targetIso).getTime();
  const now = Date.now();
  const diff = target - now;

  if (diff <= 0) {
    return { total: 0, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  return {
    total: diff,
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function CountdownUnit({ value, label, highlight = false }) {
  const padded = String(value).padStart(2, '0');
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.04 }}
      transition={{ duration: 0.25 }}
      className="flex flex-col items-center w-full"
    >
      <div
        className={`ivory-card-paper relative w-full h-[68px] sm:h-28 rounded-xl sm:rounded-2xl border shadow-[0_12px_28px_rgba(74,45,95,0.14)] flex items-center justify-center overflow-hidden ${
          highlight ? 'border-[#cfa553]/85' : 'border-[#cfa553]/55'
        }`}
      >
        {highlight && (
          <motion.span
            aria-hidden="true"
            animate={{ opacity: [0.15, 0.45, 0.15] }}
            transition={{ duration: 1, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute inset-0 bg-radial from-[#eed494]/40 to-transparent"
          />
        )}
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={padded}
            initial={{ y: 18, opacity: 0, scale: 0.9 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -18, opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="relative font-serif text-2xl sm:text-4xl md:text-5xl font-semibold text-[#311f3d] tabular-nums"
          >
            {padded}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="mt-2 font-display text-[9px] sm:text-xs tracking-[0.1em] sm:tracking-[0.2em] uppercase text-[#6d468a] font-semibold">
        {label}
      </span>
    </motion.div>
  );
}

export default function EventDetails() {
  const sectionRef = useRef(null);
  const { event, venue } = INVITATION_DATA;
  const [timeLeft, setTimeLeft] = useState(() => getTimeRemaining(event.isoDateTime));

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(getTimeRemaining(event.isoDateTime));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [event.isoDateTime]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.gsap-event-item', {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const handleDownloadIcs = () => {
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Dinesh & Aarti Engagement//EN',
      'BEGIN:VEVENT',
      'DTSTART:20261215T063000Z',
      'DTEND:20261215T103000Z',
      'SUMMARY:Dinesh & Aarti Engagement Ceremony',
      `LOCATION:${venue.fullAddress}`,
      'DESCRIPTION:With hearts full of Joy and Love, we invite you to celebrate the Engagement of Dinesh & Aarti.',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Dinesh-Aarti-Engagement.ics';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    'Dinesh & Aarti Engagement Ceremony'
  )}&dates=20261215T063000Z/20261215T103000Z&location=${encodeURIComponent(
    venue.fullAddress
  )}&details=${encodeURIComponent(
    'With hearts full of Joy and Love, join us to celebrate the Engagement of Dinesh & Aarti.'
  )}`;

  return (
    <section
      id="event-details"
      ref={sectionRef}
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
          <span className="inline-flex items-center gap-2 rounded-full border border-[#aa78ce]/45 bg-[#fffdf8]/80 px-4 py-1 text-[11px] font-display tracking-[0.24em] uppercase text-[#6e468c]">
            <Sparkles className="h-3.5 w-3.5 text-[#b88d40]" />
            Event Details
          </span>
          <h2 className="mt-3 font-script text-5xl sm:text-6xl text-[#311f3d]">
            The Auspicious Moment
          </h2>
          <FloralDivider />
        </motion.div>

        <div className="ivory-card-paper relative rounded-[30px] border border-[#cfa553]/55 p-6 sm:p-10 md:p-12 shadow-[0_22px_60px_rgba(74,45,95,0.16)] text-center overflow-hidden">
          <div
            aria-hidden="true"
            className="hidden sm:block pointer-events-none absolute -top-20 -bottom-20 w-24 bg-gradient-to-r from-transparent via-[#fff6dc]/45 to-transparent card-foil-sweep z-10"
          />

          <p className="gsap-event-item font-display text-xs sm:text-sm tracking-[0.22em] uppercase text-[#8b6624] font-semibold">
            {event.ceremonyTitle}
          </p>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 max-w-2xl mx-auto">
            <motion.div
              whileHover={{ y: -4 }}
              className="gsap-event-item rounded-2xl border border-[#cfa553]/40 bg-[#fffdf8]/84 px-5 py-6 shadow-sm flex flex-col items-center"
            >
              <div className="relative mb-3">
                <motion.span
                  aria-hidden="true"
                  animate={{ scale: [1, 1.35, 1], opacity: [0.45, 0, 0.45] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute inset-0 rounded-full border border-[#aa78ce]/55"
                />
                <div className="relative h-11 w-11 rounded-full bg-gradient-to-br from-[#efe3fa] to-[#dec4f2] flex items-center justify-center text-[#683a87]">
                  <Calendar className="h-5 w-5" />
                </div>
              </div>
              <span className="font-display text-[11px] tracking-[0.2em] uppercase text-[#6d468a]">
                {event.displayDay}
              </span>
              <p className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#311f3d]">
                {event.displayDate}
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -4 }}
              className="gsap-event-item rounded-2xl border border-[#cfa553]/40 bg-[#fffdf8]/84 px-5 py-6 shadow-sm flex flex-col items-center"
            >
              <div className="relative mb-3">
                <motion.span
                  aria-hidden="true"
                  animate={{ scale: [1, 1.35, 1], opacity: [0.45, 0, 0.45] }}
                  transition={{ duration: 3, delay: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute inset-0 rounded-full border border-[#87a28c]/55"
                />
                <div className="relative h-11 w-11 rounded-full bg-gradient-to-br from-[#ebf1ec] to-[#d2dfd5] flex items-center justify-center text-[#45614a]">
                  <Clock className="h-5 w-5" />
                </div>
              </div>
              <span className="font-display text-[11px] tracking-[0.2em] uppercase text-[#8b6624]">
                Ceremony Time
              </span>
              <p className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#311f3d]">
                {event.displayTime}
              </p>
            </motion.div>
          </div>

          <p className="gsap-event-item mt-6 font-serif italic text-base sm:text-lg text-[#563d67] max-w-xl mx-auto leading-relaxed">
            {event.ceremonyNote}
          </p>

          {/* Animated Countdown */}
          <div className="gsap-event-item mt-9 pt-8 border-t border-[#cfa553]/30">
            <p className="font-display text-[11px] sm:text-xs tracking-[0.24em] uppercase text-[#8b6624] mb-5">
              {timeLeft.total > 0 ? 'Counting Down To Forever' : 'Celebration Time Is Here'}
            </p>

            {timeLeft.total > 0 ? (
              <div className="grid grid-cols-4 gap-2 sm:gap-5 max-w-md mx-auto">
                <CountdownUnit value={timeLeft.days} label="Days" />
                <CountdownUnit value={timeLeft.hours} label="Hours" />
                <CountdownUnit value={timeLeft.minutes} label="Minutes" />
                <CountdownUnit value={timeLeft.seconds} label="Seconds" highlight />
              </div>
            ) : (
              <div className="inline-block rounded-full border border-[#cfa553]/60 bg-[#f6eefc] px-6 py-3 font-serif italic text-xl text-[#563d67]">
                Sending warm blessings to Dinesh &amp; Aarti!
              </div>
            )}
          </div>

          {/* Calendar Actions */}
          <div className="gsap-event-item mt-8 flex flex-wrap items-center justify-center gap-3">
            <motion.a
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              href={googleCalendarUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#cfa553]/70 bg-gradient-to-r from-[#fffcf6] via-[#f6ead7] to-[#fffcf6] px-5 py-2.5 text-xs font-display tracking-[0.16em] uppercase text-[#311f3d] shadow-sm hover:shadow-md transition-all"
            >
              <CalendarPlus className="h-4 w-4 text-[#8b6624]" />
              <span>Google Calendar</span>
            </motion.a>

            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              type="button"
              onClick={handleDownloadIcs}
              className="inline-flex items-center gap-2 rounded-full border border-[#aa78ce]/55 bg-[#f4ebfc]/90 px-5 py-2.5 text-xs font-display tracking-[0.16em] uppercase text-[#5c3678] shadow-sm hover:bg-[#ebdcf9] transition-colors cursor-pointer"
            >
              <Calendar className="h-4 w-4" />
              <span>Save (.ics)</span>
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}
