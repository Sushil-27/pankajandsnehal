import { HeroMainSection } from './components/HeroMainSection';
import { Bg1Section } from './components/Bg1Section';
import { EventCardsSection } from './components/EventCardsSection';
import { Bg3CountdownSection } from './components/Bg3CountdownSection';
import { Bg4VenueMapSection } from './components/Bg4VenueMapSection';
import { FloatingAudioPlayer } from './components/FloatingAudioPlayer';

export default function App() {
  return (
    <main className="w-full min-h-screen m-0 p-0 overflow-x-clip bg-[#faf4e8]">
      {/* 1. First Full-Width Main Background Image with Animated Parallax Text PNGs */}
      <HeroMainSection />

      {/* 2. Seamless Bg1 Image with Ganpati, Name, and Shlok */}
      <Bg1Section />

      {/* 3. Auto-scrolling & Clickable Event Cards Section */}
      <EventCardsSection />

      {/* 4. Seamless Bg3 with Live Wedding Countdown & bg4 with Venue Map inside Arch */}
      <Bg3CountdownSection />
      <Bg4VenueMapSection />

      {/* Floating bottom-left background music play/pause button */}
      <FloatingAudioPlayer />
    </main>
  );
}
