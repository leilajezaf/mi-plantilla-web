import { ScrollProgress } from './components/ui/ScrollProgress';
import { CustomCursor } from './components/ui/CustomCursor';
import { Navbar } from './components/layout/Navbar';
import { EditorialHero } from './components/sections/EditorialHero';
import { EditorialLedger } from './components/sections/EditorialLedger';
import { ContactCTA } from './components/sections/ContactCTA';
import { Footer } from './components/layout/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <ScrollProgress />
      <CustomCursor />
      <Navbar />
      <main>
        <EditorialHero />
        <EditorialLedger />
        <ContactCTA />
      </main>
      <Footer />
    </div>
  );
}