// src/app/blog/page.tsx
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import BlogCard from '@/components/archive/BlogCard'
import { PostStore } from '@/lib/store'
import { BlogPost } from '@/types/posts'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Blog' }

export default function BlogPage() {
  const posts = PostStore.getByType<BlogPost>('blog').filter(p => p.published)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

  return (
    <>
      <Navbar />
      <main className="pt-16">
        {/* Header */}
        <div className="px-6 md:px-12 py-20 border-b border-[rgba(10,10,10,0.12)]">
          <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.15em] uppercase text-muted mb-4">
            <span className="w-6 h-px bg-muted inline-block" />Insights
          </div>
          <h1 className="font-serif text-[clamp(48px,5vw,80px)] leading-[1.0] tracking-[-0.02em]">
            The <em className="text-muted">Blog</em>
          </h1>
          <p className="text-[16px] text-muted mt-4 max-w-lg leading-relaxed">
            Thoughts on engineering, design systems, performance and the tools we use every day.
          </p>
        </div>

        {/* Grid */}
        {posts.length === 0 ? (
          <div className="px-6 md:px-12 py-32 text-center">
            <p className="font-mono text-[11px] tracking-[0.1em] uppercase text-subtle">No posts yet — <a href="/admin/posts/new" className="text-ink underline">create the first one</a></p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((p, i) => <BlogCard key={p.id} post={p} index={i} />)}
          </div>
        )}
      </main>
      <Footer />
    </>
  )
}
