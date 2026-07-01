export function Footer() {
  return (
    <footer className="border-t border-paper/15 bg-ink-deep px-6 py-10 text-paper md:px-12">
      <div className="mx-auto flex max-w-[1600px] flex-col items-start justify-between gap-6 text-xs uppercase tracking-[0.22em] text-paper/60 md:flex-row md:items-center">
        <span className="font-serif text-xl normal-case tracking-tight text-paper">Platinum Arch</span>
        <span>© {new Date().getFullYear()} Platinum Arch — Premium Consultancy</span>
        <div className="flex gap-6">
          <a href="#" className="hover:text-paper">Privacy Policy</a>
          <a href="#" className="hover:text-paper">Terms of Service</a>
          <a href="#" className="hover:text-paper">Contact</a>
        </div>
      </div>
    </footer>
  );
}
