'use client'
// src/components/layout/Navbar.tsx
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const NAV_LINKS = [
  { href: '/services',      label: 'Services' },
  { href: '/case-studies',  label: 'Work' },
  { href: '/blog',          label: 'Blog' },
  { href: '/templates',     label: 'Templates' },
]

export default function Navbar() {
  const pathname = usePathname()
  const isAdmin = pathname.startsWith('/admin')

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between h-16 px-6 md:px-12 border-b border-[rgba(10,10,10,0.12)] bg-[rgba(245,242,236,0.95)] backdrop-blur-sm">
      {/* Logo */}
      <Link href="/" className="font-mono text-[13px] tracking-[0.12em] uppercase font-medium text-ink">
        CODEFORM
      </Link>

      {/* Nav links */}
      {!isAdmin && (
        <ul className="hidden md:flex items-center gap-10">
          {NAV_LINKS.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className={`font-mono text-[11px] tracking-[0.1em] uppercase transition-colors ${
                  pathname.startsWith(href) ? 'text-ink' : 'text-muted hover:text-ink'
                }`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      )}

      {/* Right side */}
      <div className="flex items-center gap-4">
        {isAdmin ? (
          <Link href="/" className="font-mono text-[11px] tracking-[0.1em] uppercase text-muted hover:text-ink transition-colors">
            ← View site
          </Link>
        ) : (
          <Link href="/admin/posts" className="font-mono text-[11px] tracking-[0.1em] uppercase text-muted hover:text-ink transition-colors hidden md:block">
            Admin
          </Link>
        )}
        <Link
          href="#contact"
          className="font-mono text-[11px] tracking-[0.1em] uppercase border border-ink px-5 py-2 hover:bg-ink hover:text-canvas transition-all"
        >
          Start a project
        </Link>
      </div>
    </nav>
  )
}
