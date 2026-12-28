import { ScrollProgress } from './components/ui/ScrollProgress';
import { Navbar } from './components/layout/Navbar';
import { EditorialHero } from './components/sections/EditorialHero';
import { BentoGrid } from './components/sections/BentoGrid';
import { ContactCTA } from './components/sections/ContactCTA';
import { Footer } from './components/layout/Footer';

export function App() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <ScrollProgress />
      <Navbar />
      <main>
        <EditorialHero />
        <BentoGrid />
        <ContactCTA />
      </main>
      <Footer />
    </div>
  );
}