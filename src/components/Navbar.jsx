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
    <header className="sticky top-0 z-30 -mx-[16px] border-b border-hairline bg-background px-[16px] sm:-mx-[24px] sm:px-[24px] lg:-mx-[48px] lg:px-[48px]">
      <div className="relative w-full">
        <nav
          aria-label="Main navigation"
          className="grid min-h-[64px] w-full grid-cols-2 items-center bg-background md:grid-cols-3"
        >
          <a
            href="#top"
            className="justify-self-start py-3 font-heading text-[13px] font-semibold tracking-tight text-text-primary"
          >
            Anvik Labs<span className="text-accent">.</span>
          </a>

          <div className="hidden items-center justify-center gap-6 md:flex">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="py-3 text-nav-md text-text-primary transition-colors hover:text-accent"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex items-center justify-end gap-2">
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
              className="inline-flex h-[38px] items-center justify-center rounded-full bg-accent px-4 text-button-sm text-text-primary transition-[filter,transform] hover:brightness-95 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              Talk to us
            </a>
          </div>
        </nav>

        {open && (
          <div
            id="mobile-nav"
            className="absolute left-0 right-0 top-full border-b border-hairline bg-background py-2 md:hidden"
          >
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className="block py-2 text-nav-md text-text-primary transition-colors hover:text-accent"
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
