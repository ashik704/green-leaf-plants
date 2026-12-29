export default function SiteHeader({ name }: { name: string }) {
  return (
    <header className="sticky top-0 z-10 border-b border-leaf/15 bg-paper/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a
          href="/"
          className="rounded text-lg font-semibold text-deep transition hover:text-leaf-dark focus:outline-none focus-visible:ring-4 focus-visible:ring-leaf/40"
        >
          {name}
        </a>
        <a
          href="#plants"
          className="rounded text-sm font-medium text-deep/70 transition hover:text-leaf-dark focus:outline-none focus-visible:ring-4 focus-visible:ring-leaf/40"
        >
          Plants
        </a>
      </div>
    </header>
  );
}
