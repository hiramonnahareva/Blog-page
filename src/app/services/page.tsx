// src/app/services/page.tsx
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import ServiceCard from '@/components/archive/ServiceCard'
import { PostStore } from '@/lib/store'
import { ServicePost } from '@/types/posts'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Services' }

export default function ServicesPage() {
  const posts = PostStore.getByType<ServicePost>('service').filter(p => p.published)

  return (
    <>
      <Navbar />
      <main className="pt-16">
        <div className="px-6 md:px-12 py-20 border-b border-[rgba(10,10,10,0.12)]">
          <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.15em] uppercase text-muted mb-4">
            <span className="w-6 h-px bg-muted inline-block" />What we do
          </div>
          <h1 className="font-serif text-[clamp(48px,5vw,80px)] leading-[1.0] tracking-[-0.02em]">
            Our <em className="text-muted">Services</em>
          </h1>
          <p className="text-[16px] text-muted mt-4 max-w-lg leading-relaxed">
            End-to-end digital product development — from concept to deployment and beyond.
          </p>
        </div>

        {posts.length === 0 ? (
          <div className="px-6 md:px-12 py-32 text-center">
            <p className="font-mono text-[11px] tracking-[0.1em] uppercase text-subtle">No services yet — <a href="/admin/posts/new" className="text-ink underline">add one</a></p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((p, i) => <ServiceCard key={p.id} post={p} index={i} />)}
          </div>
        )}
      </main>
      <Footer />
    </>
  )
}
