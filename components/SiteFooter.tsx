export default function SiteFooter({ phone, address }: { phone: string; address: string }) {
  const tel = phone.replace(/[^+\d]/g, "");
  return (
    <footer className="bg-deep text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-12 md:grid-cols-2">
        {phone && (
          <div className="space-y-2">
            <p className="text-sm uppercase tracking-wide text-white/60">Phone</p>
            <a
              href={`tel:${tel}`}
              className="text-lg font-medium underline-offset-4 transition hover:text-leaf hover:underline focus:outline-none focus-visible:ring-4 focus-visible:ring-leaf/50"
            >
              {phone}
            </a>
          </div>
        )}
        {address && (
          <div className="space-y-2">
            <p className="text-sm uppercase tracking-wide text-white/60">Visit us</p>
            <p className="whitespace-pre-line leading-relaxed">{address}</p>
          </div>
        )}
      </div>
    </footer>
  );
}
