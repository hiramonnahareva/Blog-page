// src/app/page.tsx
import Link from 'next/link'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { PostStore } from '@/lib/store'
import { BlogPost, CaseStudy, ServicePost, TemplatePost } from '@/types/posts'
import BlogCard from '@/components/archive/BlogCard'
import CaseStudyRow from '@/components/archive/CaseStudyRow'
import TemplateCard from '@/components/archive/TemplateCard'

export default function HomePage() {
  const blogs   = PostStore.getByType<BlogPost>('blog').filter(p => p.published).slice(0, 3)
  const cases   = PostStore.getByType<CaseStudy>('case-study').filter(p => p.published).slice(0, 4)
  const services = PostStore.getByType<ServicePost>('service').filter(p => p.published)
  const templates = PostStore.getByType<TemplatePost>('template').filter(p => p.published).slice(0, 4)

  const MARQUEE = ['Next.js','React','TypeScript','Node.js','PostgreSQL','Tailwind','Supabase','Vercel','Figma','Prisma']

  return (
    <>
      <Navbar />
      <main className="pt-16">

        {/* ── HERO ── */}
        <section className="min-h-[calc(100vh-64px)] grid grid-cols-1 md:grid-cols-2 border-b border-[rgba(10,10,10,0.12)]">
          <div className="flex flex-col justify-center px-6 md:px-12 py-20 border-b md:border-b-0 md:border-r border-[rgba(10,10,10,0.12)]">
            <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.15em] uppercase text-muted mb-8">
              <span className="w-6 h-px bg-muted inline-block" />
              Est. 2018 — Development Studio
            </div>
            <h1 className="font-serif text-[clamp(56px,6vw,96px)] leading-[1.0] tracking-[-0.02em] mb-10">
              We build<br/>
              what <em className="text-muted">you</em><br/>
              imagine.
            </h1>
            <p className="text-[16px] text-muted leading-relaxed max-w-md mb-12">
              Full-stack development studio crafting digital products, scalable systems, and ready-to-ship templates for ambitious teams.
            </p>
            <div className="flex items-center gap-6">
              <Link href="/services" className="bg-ink text-canvas font-mono text-[11px] tracking-[0.1em] uppercase px-8 py-3.5 hover:bg-accent hover:text-ink transition-all">
                Our Services
              </Link>
              <Link href="/case-studies" className="flex items-center gap-2 font-mono text-[11px] tracking-[0.1em] uppercase text-muted hover:text-ink transition-colors">
                View work <span>→</span>
              </Link>
            </div>
          </div>

          <div className="flex flex-col justify-end px-6 md:px-12 py-20">
            {/* Stats */}
            <div className="grid grid-cols-2 border border-[rgba(10,10,10,0.12)] mb-10 animate-fade-up">
              {[['127','Projects shipped'],['98%','Client satisfaction'],['40+','Templates sold'],['6yr','In the field']].map(([n,l]) => (
                <div key={l} className="p-7 border border-[rgba(10,10,10,0.12)]">
                  <div className="font-serif text-[48px] leading-none mb-1.5">{n}</div>
                  <div className="font-mono text-[10px] tracking-[0.1em] uppercase text-muted">{l}</div>
                </div>
              ))}
            </div>
            {/* Marquee */}
            <div className="overflow-hidden border-t border-[rgba(10,10,10,0.12)] py-4">
              <div className="flex gap-12 animate-[marquee_20s_linear_infinite] whitespace-nowrap">
                {[...MARQUEE,...MARQUEE].map((t, i) => (
                  <span key={i} className="font-mono text-[11px] tracking-[0.1em] uppercase text-muted">
                    {i % 1 === 0 && i > 0 ? `· ${t}` : t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── SERVICES ── */}
        <section id="services" className="border-b border-[rgba(10,10,10,0.12)]">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between px-6 md:px-12 py-16 border-b border-[rgba(10,10,10,0.12)]">
            <div>
              <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.15em] uppercase text-muted mb-4">
                <span className="w-6 h-px bg-muted inline-block" />What we do
              </div>
              <h2 className="font-serif text-[clamp(36px,4vw,56px)] leading-[1.1] tracking-[-0.02em]">
                Our <em className="text-muted">Services</em>
              </h2>
            </div>
            <Link href="/services" className="font-mono text-[11px] tracking-[0.1em] uppercase border-b border-ink pb-0.5 mt-4 md:mt-0 hover:text-muted hover:border-muted transition-colors">
              All services →
            </Link>
          </div>
          <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3`}>
            {services.map((s, i) => (
              <Link
                key={s.id}
                href={`/services/${s.slug}`}
                className="group block p-10 border-r border-b border-[rgba(10,10,10,0.12)] text-ink no-underline hover:bg-ink transition-colors relative"
              >
                <div className="font-mono text-[11px] tracking-[0.1em] text-subtle mb-10 group-hover:text-[rgba(255,255,255,0.3)] transition-colors">
                  {String(i+1).padStart(2,'0')}
                </div>
                <h3 className="font-serif text-[28px] mb-4 leading-[1.2] group-hover:text-canvas transition-colors">{s.title}</h3>
                <p className="text-[14px] text-muted leading-relaxed mb-8 line-clamp-2 group-hover:text-[rgba(255,255,255,0.6)] transition-colors">{s.description}</p>
                <div className="flex flex-wrap gap-2 mb-10">
                  {s.features.slice(0,3).map(f => (
                    <span key={f.title} className="font-mono text-[10px] tracking-[0.08em] uppercase text-muted border border-[rgba(10,10,10,0.12)] px-2.5 py-1 group-hover:text-[rgba(255,255,255,0.5)] group-hover:border-[rgba(255,255,255,0.15)] transition-colors">
                      {f.title}
                    </span>
                  ))}
                </div>
                {s.pricing && <div className="font-mono text-[12px] text-muted group-hover:text-accent transition-colors mb-2">{s.pricing}</div>}
                <span className="text-xl text-muted group-hover:text-accent group-hover:-rotate-45 inline-block transition-all">↗</span>
              </Link>
            ))}
          </div>
        </section>

        {/* ── CASE STUDIES ── */}
        <section id="work" className="border-b border-[rgba(10,10,10,0.12)]">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between px-6 md:px-12 py-16 border-b border-[rgba(10,10,10,0.12)]">
            <div>
              <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.15em] uppercase text-muted mb-4">
                <span className="w-6 h-px bg-muted inline-block" />Selected work
              </div>
              <h2 className="font-serif text-[clamp(36px,4vw,56px)] leading-[1.1] tracking-[-0.02em]">
                Case <em className="text-muted">Studies</em>
              </h2>
            </div>
            <Link href="/case-studies" className="font-mono text-[11px] tracking-[0.1em] uppercase border-b border-ink pb-0.5 mt-4 md:mt-0 hover:text-muted hover:border-muted transition-colors">
              All projects →
            </Link>
          </div>
          {cases.map((c, i) => <CaseStudyRow key={c.id} post={c} index={i} />)}
        </section>

        {/* ── BLOG ── */}
        <section id="blog" className="border-b border-[rgba(10,10,10,0.12)]">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between px-6 md:px-12 py-16 border-b border-[rgba(10,10,10,0.12)]">
            <div>
              <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.15em] uppercase text-muted mb-4">
                <span className="w-6 h-px bg-muted inline-block" />Insights
              </div>
              <h2 className="font-serif text-[clamp(36px,4vw,56px)] leading-[1.1] tracking-[-0.02em]">
                From <em className="text-muted">the blog</em>
              </h2>
            </div>
            <Link href="/blog" className="font-mono text-[11px] tracking-[0.1em] uppercase border-b border-ink pb-0.5 mt-4 md:mt-0 hover:text-muted hover:border-muted transition-colors">
              All posts →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3">
            {blogs.map((b, i) => <BlogCard key={b.id} post={b} index={i} />)}
          </div>
        </section>

        {/* ── TEMPLATES ── */}
        <section id="templates" className="border-b border-[rgba(10,10,10,0.12)]">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between px-6 md:px-12 py-16 border-b border-[rgba(10,10,10,0.12)]">
            <div>
              <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.15em] uppercase text-muted mb-4">
                <span className="w-6 h-px bg-muted inline-block" />Ready to ship
              </div>
              <h2 className="font-serif text-[clamp(36px,4vw,56px)] leading-[1.1] tracking-[-0.02em]">
                Our <em className="text-muted">Templates</em>
              </h2>
            </div>
            <Link href="/templates" className="font-mono text-[11px] tracking-[0.1em] uppercase border-b border-ink pb-0.5 mt-4 md:mt-0 hover:text-muted hover:border-muted transition-colors">
              Browse all →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {templates.map((t, i) => <TemplateCard key={t.id} post={t} index={i} />)}
          </div>
        </section>

        {/* ── CTA ── */}
        <section id="contact" className="grid grid-cols-1 md:grid-cols-2 border-b border-[rgba(10,10,10,0.12)]">
          <div className="bg-ink px-6 md:px-12 py-20 flex flex-col justify-center border-b md:border-b-0 md:border-r border-[rgba(255,255,255,0.08)]">
            <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.15em] uppercase text-[rgba(255,255,255,0.3)] mb-8">
              <span className="w-6 h-px bg-[rgba(255,255,255,0.3)] inline-block" />Work with us
            </div>
            <h2 className="font-serif text-[clamp(36px,4vw,56px)] text-canvas leading-[1.1] tracking-[-0.02em] mb-8">
              Have a project<br/>
              <em className="text-[rgba(245,242,236,0.4)]">in mind?</em>
            </h2>
            <a href="mailto:hello@codeform.dev" className="self-start bg-canvas text-ink font-mono text-[11px] tracking-[0.1em] uppercase px-8 py-3.5 hover:bg-accent transition-all">
              hello@codeform.dev
            </a>
          </div>
          <div className="bg-accent px-6 md:px-12 py-20 flex flex-col justify-center">
            <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.15em] uppercase text-[rgba(10,10,10,0.5)] mb-6">
              <span className="w-6 h-px bg-[rgba(10,10,10,0.3)] inline-block" />Not ready yet?
            </div>
            <h3 className="font-serif text-[36px] text-ink leading-[1.1] mb-4">
              Start with<br/>a template.
            </h3>
            <p className="text-[14px] text-[rgba(10,10,10,0.6)] leading-relaxed mb-8 max-w-sm">
              Browse our library of production-ready templates and ship your product faster — without starting from zero.
            </p>
            <Link href="/templates" className="self-start bg-ink text-canvas font-mono text-[11px] tracking-[0.1em] uppercase px-8 py-3.5 hover:bg-[#222] transition-colors">
              Browse templates
            </Link>
          </div>
        </section>

      </main>
      <Footer />
    </>
  )
}
