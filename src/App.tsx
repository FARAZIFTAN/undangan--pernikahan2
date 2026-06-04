import { useState, useRef, useEffect } from 'react';
import OpeningCover from './components/OpeningCover';
import HeroSection from './components/HeroSection';
import QuoteSection from './components/QuoteSection';
import BrideGroomSection from './components/BrideGroomSection';
import CountdownSection from './components/CountdownSection';
import EventSection from './components/EventSection';
import MapsSection from './components/MapsSection';
import LoveStorySection from './components/LoveStorySection';
import GallerySection from './components/GallerySection';
import RSVPSection from './components/RSVPSection';
import WeddingGiftSection from './components/WeddingGiftSection';
import WishesSection from './components/WishesSection';
import FooterSection from './components/FooterSection';
import FloatingButtons from './components/FloatingButtons';
import SectionDivider from './components/SectionDivider';

function getGuestName(): string {
  const params = new URLSearchParams(window.location.search);
  return params.get('to') || '';
}

function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const guestName = getGuestName();

  useEffect(() => {
    audioRef.current = new Audio(
      'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'
    );
    audioRef.current.loop = true;
    audioRef.current.volume = 0.3;
  }, []);

  const handleOpen = () => {
    setIsOpened(true);
    if (audioRef.current) {
      audioRef.current.play().then(() => {
        setMusicPlaying(true);
      }).catch(() => {
        // autoplay blocked
      });
    }
  };

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (musicPlaying) {
      audioRef.current.pause();
      setMusicPlaying(false);
    } else {
      audioRef.current.play().then(() => {
        setMusicPlaying(true);
      }).catch(() => {});
    }
  };

  return (
    <div className="min-h-screen bg-beige-100 overflow-x-hidden">
      <OpeningCover guestName={guestName} onOpen={handleOpen} />

      {isOpened && (
        <main className="relative">
          <HeroSection />
          <SectionDivider />
          <QuoteSection />
          <SectionDivider />
          <BrideGroomSection />
          <SectionDivider />
          <CountdownSection />
          <SectionDivider />
          <EventSection />
          <SectionDivider />
          <MapsSection />
          <SectionDivider />
          <LoveStorySection />
          <SectionDivider />
          <GallerySection />
          <SectionDivider />
          <RSVPSection />
          <SectionDivider />
          <WeddingGiftSection />
          <SectionDivider />
          <WishesSection />
          <FooterSection />
        </main>
      )}

      {isOpened && (
        <FloatingButtons musicPlaying={musicPlaying} onToggleMusic={toggleMusic} />
      )}
    </div>
  );
}

export default App;
