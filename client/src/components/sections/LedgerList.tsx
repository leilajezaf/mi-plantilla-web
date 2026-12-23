import type { ArchiveItem } from '../../types/content';

interface LedgerListProps {
  items: ArchiveItem[];
}

export function LedgerList({ items }: LedgerListProps) {
  return (
    <section id="archivo" className="mx-auto max-w-6xl px-6 py-16 md:px-12">
      <div className="mb-8 flex items-baseline justify-between border-b border-ink pb-3">
        <h2 className="text-xs uppercase tracking-[0.2em]">Índice de Archivo</h2>
        <span className="text-xs text-muted">{items.length} registros</span>
      </div>

      <ul className="divide-y divide-rule border-b border-rule">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={item.href}
              className="group grid grid-cols-12 items-baseline gap-4 py-6 transition-colors hover:bg-ink/20"
            >
              <span className="col-span-2 text-xs text-muted md:col-span-1">
                {item.index}
              </span>
              <span className="col-span-10 font-serif text-xl transition-transform duration-300 group-hover:translate-x-1 md:col-span-6 md:text-2xl">
                {item.title}
              </span>
              <span className="col-span-8 text-xs uppercase tracking-wider text-muted md:col-span-3">
                {item.category}
              </span>
              <span className="col-span-4 text-right text-xs text-muted md:col-span-2">
                {item.year}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}