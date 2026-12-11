import { useEffect, useState } from 'react';
import { SECTIONS_NAV } from '../../data/invitationData';

export default function NavigationDots() {
  const [activeId, setActiveId] = useState(SECTIONS_NAV[0].id);

  useEffect(() => {
    const observers = [];
    SECTIONS_NAV.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveId(id);
            }
          });
        },
        { rootMargin: '-38% 0px -38% 0px', threshold: 0.05 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* Desktop luxury side rail */}
      <nav
        aria-label="Invitation sections"
        className="hidden lg:flex fixed right-6 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-3.5"
      >
        {SECTIONS_NAV.map((item) => {
          const active = activeId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollTo(item.id)}
              className="group flex items-center gap-2.5 cursor-pointer py-0.5"
            >
              <span
                className={`text-[11px] font-display tracking-[0.16em] uppercase transition-all duration-300 ${
                  active
                    ? 'opacity-100 text-[#8b6624] translate-x-0'
                    : 'opacity-0 group-hover:opacity-90 text-[#5e4472] translate-x-2 group-hover:translate-x-0'
                }`}
              >
                {item.label}
              </span>
              <span
                className={`block rounded-full transition-all duration-300 border ${
                  active
                    ? 'h-3 w-3 bg-[#c89e4c] border-[#8b6624] shadow-[0_0_10px_rgba(200,158,76,0.65)]'
                    : 'h-2 w-2 bg-[#fffdf8]/75 border-[#b88d40]/55 group-hover:scale-125'
                }`}
              />
            </button>
          );
        })}
      </nav>

      {/* Mobile bottom floating quick-jump bar */}
      <nav
        aria-label="Invitation sections"
        className="lg:hidden fixed bottom-3 left-1/2 -translate-x-1/2 z-40 flex items-center justify-center gap-0.5 sm:gap-1 rounded-full border border-[#cfa553]/45 bg-[#fffdf8]/92 backdrop-blur-md px-2 py-1.5 shadow-[0_10px_28px_rgba(74,45,95,0.18)] max-w-[95vw] overflow-x-auto"
      >
        {SECTIONS_NAV.map((item) => {
          const active = activeId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollTo(item.id)}
              className={`px-2 sm:px-2.5 py-1 rounded-full text-[9.5px] sm:text-[10px] font-display tracking-[0.06em] sm:tracking-[0.1em] uppercase whitespace-nowrap transition-all cursor-pointer ${
                active
                  ? 'bg-gradient-to-r from-[#e7d6f7] via-[#f5effc] to-[#e2ece4] text-[#311f3d] font-semibold shadow-sm'
                  : 'text-[#6a4f80] hover:text-[#311f3d]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </>
  );
}
