import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import AmbientPetalsCanvas from './components/three/AmbientPetalsCanvas';
import WelcomeEnvelope from './components/sections/WelcomeEnvelope';
import MainInvitation from './components/sections/MainInvitation';
import CoupleSection from './components/sections/CoupleSection';
import EventDetails from './components/sections/EventDetails';
import VenueSection from './components/sections/VenueSection';
import ClosingSection from './components/sections/ClosingSection';
import MusicControl from './components/ui/MusicControl';
import NavigationDots from './components/ui/NavigationDots';
import { musicEngine } from './utils/musicEngine';

export default function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const scrollProgressRef = useRef(0);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const unsubscribe = musicEngine.subscribe(setIsMusicPlaying);

    const handleScroll = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      scrollProgressRef.current = window.scrollY / maxScroll;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      unsubscribe();
      window.removeEventListener('scroll', handleScroll);
      musicEngine.dispose();
    };
  }, []);

  const handleOpenStart = useCallback(() => {
    musicEngine.start().catch(() => {});
  }, []);

  const handleRevealComplete = useCallback(() => {
    setIsOpened(true);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const handleReplayEnvelope = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsOpened(false);
  }, []);

  const handleToggleMusic = useCallback(() => {
    musicEngine.toggle().catch(() => {});
  }, []);

  return (
    <div className="relative min-h-[100dvh] w-full overflow-x-hidden">
      {/* Persistent 3D Lavender Petals, Blossoms & Golden Dust Backdrop */}
      <AmbientPetalsCanvas scrollProgressRef={scrollProgressRef} />

      {/* Top Scroll Progress Ribbon */}
      {isOpened && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
          className="fixed top-0 left-0 right-0 h-[3px] z-50 bg-gradient-to-r from-[#b882d9] via-[#e4c374] to-[#87a28c]"
        />
      )}

      {/* Romantic Music Toggle Control */}
      <MusicControl isPlaying={isMusicPlaying} onToggle={handleToggleMusic} />

      <AnimatePresence mode="wait">
        {!isOpened ? (
          <WelcomeEnvelope
            key="welcome-envelope"
            onOpenStart={handleOpenStart}
            onRevealComplete={handleRevealComplete}
          />
        ) : (
          <motion.main
            key="invitation-suite"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10"
          >
            <NavigationDots />
            <MainInvitation />
            <CoupleSection />
            <EventDetails />
            <VenueSection />
            <ClosingSection onReplayEnvelope={handleReplayEnvelope} />
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
}
