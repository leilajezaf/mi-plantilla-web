interface UnderlineLinkProps {
  href: string;
  children: React.ReactNode;
}

export function UnderlineLink({ href, children }: UnderlineLinkProps) {
  return (
    <a
      href={href}
      className="group relative inline-block text-sm tracking-wide text-ink"
    >
      <span>{children}</span>
      <span className="block h-px w-full origin-left scale-x-100 bg-ink transition-transform duration-300 group-hover:scale-x-0" />
    </a>
  );
}