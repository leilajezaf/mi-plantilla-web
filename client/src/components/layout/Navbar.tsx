import { siteConfig } from '../../config/site';
import { UnderlineLink } from '../ui/UnderlineLink';

export function Navbar() {
  return (
    <header className="w-full border-b border-rule px-6 py-5 md:px-12">
      <nav className="mx-auto flex max-w-6xl items-center justify-between">
        <span className="font-serif text-lg tracking-tight">{siteConfig.brand}</span>
        <div className="flex items-center gap-8">
          <UnderlineLink href="#archivo">Archivo</UnderlineLink>
          <UnderlineLink href="#contacto">Contacto</UnderlineLink>
        </div>
      </nav>
    </header>
  );
}