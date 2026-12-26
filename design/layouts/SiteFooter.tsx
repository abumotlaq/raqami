export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-white/10 bg-[#0d0d0f]">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 text-sm sm:grid-cols-2 md:grid-cols-4 lg:px-6">
        <div>
          <div className="text-lg font-bold">Raqami</div>
          <p className="mt-3 max-w-xs leading-7 text-muted">A curated digital marketplace for downloadable books, templates, code, and audio effects.</p>
        </div>
        <div>
          <h2 className="mb-3 font-semibold text-cyan">Customer Support</h2>
          <ul className="space-y-2 text-muted">
            <li><a className="hover:text-white" href="/orders">Orders</a></li>
            <li><a className="hover:text-white" href="/library">Downloads</a></li>
            <li><a className="hover:text-white" href="mailto:support@raqami.com">Contact us</a></li>
          </ul>
        </div>
        <div>
          <h2 className="mb-3 font-semibold text-cyan">Explore</h2>
          <ul className="space-y-2 text-muted">
            <li><a className="hover:text-white" href="/">Home</a></li>
            <li><a className="hover:text-white" href="/library">Library</a></li>
            <li><a className="hover:text-white" href="/cart">Cart</a></li>
          </ul>
        </div>
        <div>
          <h2 className="mb-3 font-semibold text-cyan">Follow</h2>
          <div className="flex gap-2" aria-label="Social media links">
            <a className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 text-xs hover:border-cyan/40" href="#" aria-label="LinkedIn">Li</a>
            <a className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 text-xs hover:border-cyan/40" href="#" aria-label="Instagram">Ig</a>
            <a className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 text-xs hover:border-cyan/40" href="#" aria-label="X">X</a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/5 py-4 text-center text-xs text-white/45">
        Raqami © {new Date().getFullYear()} · All rights reserved
      </div>
    </footer>
  )
}
