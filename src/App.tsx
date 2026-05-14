import { LenisProvider } from './components/LenisProvider';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { GradientGallery } from './components/GradientGallery';
import { InteractiveExploration } from './components/InteractiveExploration';
import { Philosophy } from './components/Philosophy';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <LenisProvider>
      <div className="noise-overlay" />
      <Navigation />
      <main className="bg-[#050505] min-h-screen">
        <Hero />
        <GradientGallery />
        <InteractiveExploration />
        <Philosophy />
        <FinalCTA />
      </main>
      <Footer />
    </LenisProvider>
  );
}
