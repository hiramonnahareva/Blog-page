// src/app/templates/page.tsx
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import TemplateCard from '@/components/archive/TemplateCard'
import { PostStore } from '@/lib/store'
import { TemplatePost } from '@/types/posts'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Templates' }

export default function TemplatesPage() {
  const posts = PostStore.getByType<TemplatePost>('template').filter(p => p.published)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

  return (
    <>
      <Navbar />
      <main className="pt-16">
        <div className="px-6 md:px-12 py-20 border-b border-[rgba(10,10,10,0.12)]">
          <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.15em] uppercase text-muted mb-4">
            <span className="w-6 h-px bg-muted inline-block" />Ready to ship
          </div>
          <h1 className="font-serif text-[clamp(48px,5vw,80px)] leading-[1.0] tracking-[-0.02em]">
            Our <em className="text-muted">Templates</em>
          </h1>
          <p className="text-[16px] text-muted mt-4 max-w-lg leading-relaxed">
            Production-ready starters. Download, customise and ship. No rebuilding from scratch.
          </p>
        </div>

        {posts.length === 0 ? (
          <div className="px-6 md:px-12 py-32 text-center">
            <p className="font-mono text-[11px] tracking-[0.1em] uppercase text-subtle">No templates yet — <a href="/admin/posts/new" className="text-ink underline">add one</a></p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {posts.map((p, i) => <TemplateCard key={p.id} post={p} index={i} />)}
          </div>
        )}
      </main>
      <Footer />
    </>
  )
}
