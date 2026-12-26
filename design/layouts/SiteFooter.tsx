
import { Link } from 'react-router-dom'

const footerLinkClass =
  'block w-fit text-sm leading-6 text-muted [overflow-wrap:normal] [word-break:normal] [white-space:normal] transition-colors hover:text-white'

export function SiteFooter() {
  return (
    <footer className="mt-auto w-full shrink-0 border-t border-white/10 bg-[#0d0d0f]">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-x-10 gap-y-9 px-4 py-10 sm:grid-cols-2 xl:grid-cols-[1.5fr_1fr_1fr_1fr] lg:px-6">

        {/* Brand */}
        <div className="min-w-0">
          <Link
            to="/"
            className="inline-flex text-lg font-bold text-white transition-colors hover:text-cyan"
            aria-label="Raqami home"
          >
            Raqami
          </Link>

          <p className="mt-3 max-w-[42ch] text-sm leading-7 text-muted [overflow-wrap:normal] [word-break:normal] [white-space:normal]">
            A curated digital marketplace for downloadable books, templates,
            code, and audio effects.
          </p>
        </div>

        {/* Customer Support */}
        <div className="min-w-0">
          <h2 className="mb-4 whitespace-nowrap text-sm font-semibold text-cyan">
            Customer Support
          </h2>

          <ul className="grid gap-3">
            <li>
              <Link className={footerLinkClass} to="/orders">
                Orders
              </Link>
            </li>
            <li>
              <Link className={footerLinkClass} to="/library">
                Downloads
              </Link>
            </li>
            <li>
              <a className={footerLinkClass} href="mailto:oabumotlaq@gmail.com">
                Contact us
              </a>
            </li>
          </ul>
        </div>

        {/* Explore */}
        <div className="min-w-0">
          <h2 className="mb-4 text-sm font-semibold text-cyan">
            Explore
          </h2>

          <ul className="grid gap-3">
            <li>
              <Link className={footerLinkClass} to="/">
                Home
              </Link>
            </li>
            <li>
              <Link className={footerLinkClass} to="/library">
                Library
              </Link>
            </li>
            <li>
              <Link className={footerLinkClass} to="/cart">
                Cart
              </Link>
            </li>
          </ul>
        </div>

        {/* Follow */}
        <div className="min-w-0">
          <h2 className="mb-4 text-sm font-semibold text-cyan">
            Follow
          </h2>

          <div className="flex flex-wrap gap-2" aria-label="Social media links">
            <a
              className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-white/10 text-xs text-white transition-colors hover:border-cyan/40 hover:text-cyan"
              href="#"
              aria-label="LinkedIn"
            >
              Li
            </a>

            <a
              className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-white/10 text-xs text-white transition-colors hover:border-cyan/40 hover:text-cyan"
              href="#"
              aria-label="Instagram"
            >
              Ig
            </a>

            <a
              className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-white/10 text-xs text-white transition-colors hover:border-cyan/40 hover:text-cyan"
              href="#"
              aria-label="X"
            >
              X
            </a>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="w-full border-t border-white/5 px-4 py-4 text-center text-xs leading-5 text-white/45">
        Raqami © {new Date().getFullYear()} · All rights reserved
      </div>
    </footer>
  )
}
