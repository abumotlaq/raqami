
import { Link } from 'react-router-dom'

const footerLinkClass =
  'inline-flex w-fit items-center gap-2 text-sm leading-6 text-muted [overflow-wrap:normal] [word-break:normal] [white-space:normal] transition-colors hover:text-white'

type FooterIconName =
  | 'orders'
  | 'downloads'
  | 'contact'
  | 'home'
  | 'library'
  | 'cart'

function FooterIcon({ name }: { name: FooterIconName }) {
  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.7"
      viewBox="0 0 24 24"
    >
      {name === 'orders' ? (
        <>
          <path d="M8 5H5v16h14V5h-3" />
          <path d="M9 3h6v4H9zM8 12h8M8 16h8" />
        </>
      ) : null}
      {name === 'downloads' ? (
        <>
          <path d="M12 3v12m0 0 4-4m-4 4-4-4" />
          <path d="M5 16v4h14v-4" />
        </>
      ) : null}
      {name === 'contact' ? (
        <>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m4 7 8 6 8-6" />
        </>
      ) : null}
      {name === 'home' ? (
        <>
          <path d="m3 10 9-7 9 7" />
          <path d="M5 9v12h14V9M9 21v-7h6v7" />
        </>
      ) : null}
      {name === 'library' ? (
        <>
          <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 1 4 17.5z" />
          <path d="M4 17.5A2.5 2.5 0 0 1 6.5 15H20M8 7h8" />
        </>
      ) : null}
      {name === 'cart' ? (
        <>
          <path d="M3 4h2l2.2 11.1a2 2 0 0 0 2 1.6h8.2a2 2 0 0 0 2-1.6L21 8H6" />
          <circle cx="10" cy="20" r="1" />
          <circle cx="18" cy="20" r="1" />
        </>
      ) : null}
    </svg>
  )
}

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
                <FooterIcon name="orders" />
                Orders
              </Link>
            </li>
            <li>
              <Link className={footerLinkClass} to="/library">
                <FooterIcon name="downloads" />
                Downloads
              </Link>
            </li>
            <li>
              <a className={footerLinkClass} href="mailto:oabumotlaq@gmail.com">
                <FooterIcon name="contact" />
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
                <FooterIcon name="home" />
                Home
              </Link>
            </li>
            <li>
              <Link className={footerLinkClass} to="/library">
                <FooterIcon name="library" />
                Library
              </Link>
            </li>
            <li>
              <Link className={footerLinkClass} to="/cart">
                <FooterIcon name="cart" />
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
              href="https://www.linkedin.com/in/osamaabumotlaq/"
              aria-label="LinkedIn"
            >
              <svg aria-hidden="true" className="h-[18px] w-[18px]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M5.2 8.7H2.1V22h3.1V8.7ZM3.65 2a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6ZM22 13.9c0-4-2.1-5.8-4.9-5.8a4.2 4.2 0 0 0-3.8 2.1V8.7h-3V22h3.1v-6.6c0-1.7.3-3.4 2.5-3.4s2.2 2 2.2 3.5V22h3.1l.8-8.1Z" />
              </svg>
            </a>

            <a
              className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-white/10 text-xs text-white transition-colors hover:border-cyan/40 hover:text-cyan"
              href="https://www.instagram.com/osama_motlaq/"
              aria-label="Instagram"
            >
              <svg aria-hidden="true" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none" />
              </svg>
            </a>

            <a
              className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-white/10 text-xs text-white transition-colors hover:border-cyan/40 hover:text-cyan"
              href="https://twitter.com/osamaabumotlaq"
              aria-label="X"
            >
              <svg aria-hidden="true" className="h-[18px] w-[18px]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-5-7.5L5.4 22H2.2l7.3-8.4L1.8 2h6.5l4.5 6.9L18.9 2Zm-1.1 18h1.7L7.3 3.9H5.5L17.8 20Z" />
              </svg>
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
