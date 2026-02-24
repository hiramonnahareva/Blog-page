// src/app/case-studies/page.tsx
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import CaseStudyRow from '@/components/archive/CaseStudyRow'
import { PostStore } from '@/lib/store'
import { CaseStudy } from '@/types/posts'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Case Studies' }

export default function CaseStudiesPage() {
  const posts = PostStore.getByType<CaseStudy>('case-study').filter(p => p.published)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

  return (
    <>
      <Navbar />
      <main className="pt-16">
        <div className="px-6 md:px-12 py-20 border-b border-[rgba(10,10,10,0.12)]">
          <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.15em] uppercase text-muted mb-4">
            <span className="w-6 h-px bg-muted inline-block" />Selected work
          </div>
          <h1 className="font-serif text-[clamp(48px,5vw,80px)] leading-[1.0] tracking-[-0.02em]">
            Case <em className="text-muted">Studies</em>
          </h1>
          <p className="text-[16px] text-muted mt-4 max-w-lg leading-relaxed">
            Real projects, real results. A selection of client work from the last few years.
          </p>
        </div>

        {/* Column headers */}
        {posts.length > 0 && (
          <div className="hidden md:grid grid-cols-[80px_1fr_200px_160px] gap-8 px-12 py-4 border-b border-[rgba(10,10,10,0.12)] bg-[rgba(10,10,10,0.02)]">
            {['#','Project','Client','Industry'].map(h => (
              <span key={h} className="font-mono text-[10px] tracking-[0.1em] uppercase text-subtle">{h}</span>
            ))}
          </div>
        )}

        {posts.length === 0 ? (
          <div className="px-6 md:px-12 py-32 text-center">
            <p className="font-mono text-[11px] tracking-[0.1em] uppercase text-subtle">No case studies yet — <a href="/admin/posts/new" className="text-ink underline">create the first one</a></p>
          </div>
        ) : (
          posts.map((p, i) => <CaseStudyRow key={p.id} post={p} index={i} />)
        )}
      </main>
      <Footer />
    </>
  )
}
