// src/components/layout/Footer.tsx
import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="border-t border-[rgba(10,10,10,0.12)]">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-12 px-6 md:px-12 py-16 border-b border-[rgba(10,10,10,0.12)]">
        <div>
          <Link href="/" className="font-mono text-[13px] tracking-[0.12em] uppercase font-medium block mb-4">
            CODEFORM
          </Link>
          <p className="text-[13px] text-muted leading-relaxed max-w-[200px]">
            A development studio building thoughtful software for ambitious teams.
          </p>
        </div>
        <div>
          <h4 className="font-mono text-[10px] tracking-[0.12em] uppercase text-subtle mb-5">Services</h4>
          <ul className="space-y-2.5">
            {['Web Development','API & Backend','UI/UX Design','E-Commerce','Maintenance'].map(s => (
              <li key={s}><Link href="/services" className="text-[13px] text-muted hover:text-ink transition-colors">{s}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-mono text-[10px] tracking-[0.12em] uppercase text-subtle mb-5">Content</h4>
          <ul className="space-y-2.5">
            {[['Case Studies','/case-studies'],['Blog','/blog'],['Templates','/templates']].map(([l,h]) => (
              <li key={h}><Link href={h} className="text-[13px] text-muted hover:text-ink transition-colors">{l}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-mono text-[10px] tracking-[0.12em] uppercase text-subtle mb-5">Company</h4>
          <ul className="space-y-2.5">
            {['About','Careers','Contact','Privacy Policy'].map(s => (
              <li key={s}><Link href="#" className="text-[13px] text-muted hover:text-ink transition-colors">{s}</Link></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="flex flex-col md:flex-row justify-between items-center gap-2 px-6 md:px-12 py-5">
        <span className="font-mono text-[10px] tracking-[0.08em] uppercase text-subtle">
          © {new Date().getFullYear()} Codeform Studio. All rights reserved.
        </span>
        <span className="font-mono text-[10px] tracking-[0.08em] uppercase text-subtle">
          Dhaka, Bangladesh · hello@codeform.dev
        </span>
      </div>
    </footer>
  )
}
