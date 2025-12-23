export function Footer() {
  return (
    <footer className="border-t border-black/5">
      <div className="mx-auto max-w-5xl px-4 py-10 text-sm text-slate-600">
        <p>© {new Date().getFullYear()} Sunil Balami. Built with Next.js.</p>
      </div>
    </footer>
  );
}
