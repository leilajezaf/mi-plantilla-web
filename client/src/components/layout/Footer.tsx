import { siteConfig } from '../../config/site';

export function Footer() {
  return (
    <footer
      id="contacto"
      className="mx-auto mt-24 max-w-6xl border-t border-rule px-6 py-12 text-xs text-muted md:px-12"
    >
      <div className="flex flex-col justify-between gap-4 md:flex-row">
        <span>{siteConfig.location}</span>
        <a href={`mailto:${siteConfig.email}`} className="text-ink hover:underline">
          {siteConfig.email}
        </a>
        <span>© {new Date().getFullYear()} {siteConfig.brand}</span>
      </div>
    </footer>
  );
}