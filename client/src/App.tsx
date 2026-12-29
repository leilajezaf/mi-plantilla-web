import { ScrollProgress } from './components/ui/ScrollProgress';
import { CustomCursor } from './components/ui/CustomCursor';
import { Navbar } from './components/layout/Navbar';
import { EditorialHero } from './components/sections/EditorialHero';
import { CaseStudySplit } from './components/sections/CaseStudySplit';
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
        <CaseStudySplit />
        <ContactCTA />
      </main>
      <Footer />
    </div>
  );
}