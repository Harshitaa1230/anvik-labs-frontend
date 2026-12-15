import { useState } from 'react'

const navItems = [
  { label: 'Work', href: '#how-we-work' },
  { label: 'Services', href: '#services' },
]

function MenuIcon({ open }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      aria-hidden="true"
    >
      {open ? (
        <>
          <path d="M6 6l12 12" />
          <path d="M18 6L6 18" />
        </>
      ) : (
        <>
          <path d="M4 8h16" />
          <path d="M4 16h16" />
        </>
      )}
    </svg>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-4 z-30 pt-4">
      <div className="relative mx-auto w-full max-w-3xl">
        <nav
          aria-label="Main navigation"
          className="grid grid-cols-2 items-center rounded-full border border-hairline bg-background px-2 py-2 shadow-soft md:grid-cols-3"
        >
          <a
            href="#top"
            className="justify-self-start rounded-full px-3 py-2 font-heading text-[15px] font-semibold tracking-tight text-text-primary"
          >
            Anvik Labs<span className="text-accent">.</span>
          </a>

          <div className="hidden items-center justify-center gap-1 md:flex">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="rounded-full px-4 py-2 text-nav-md text-text-primary transition-colors hover:bg-surface"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex items-center justify-end gap-1">
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full text-text-primary transition-colors hover:bg-surface md:hidden"
            >
              <MenuIcon open={open} />
            </button>

            <a
              href="#contact"
              className="rounded-full bg-accent px-4 py-2 text-button-sm text-text-primary shadow-soft transition-[transform,filter] hover:brightness-95 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:px-5 md:text-button-md"
            >
              Talk to us
            </a>
          </div>
        </nav>

        {open && (
          <div
            id="mobile-nav"
            className="absolute left-0 right-0 top-full mt-2 rounded-2xl border border-hairline bg-background p-2 shadow-soft md:hidden"
          >
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-2 text-nav-md text-text-primary transition-colors hover:bg-surface"
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </header>
  )
}
