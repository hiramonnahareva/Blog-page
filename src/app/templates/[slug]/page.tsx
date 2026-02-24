'use client'
// src/app/templates/[slug]/page.tsx
import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { PostStore } from '@/lib/store'
import { TemplatePost } from '@/types/posts'
import Link from 'next/link'

export default function TemplatePage() {
  const { slug } = useParams<{ slug: string }>()
  const [post, setPost] = useState<TemplatePost | null>(null)

  useEffect(() => {
    const p = PostStore.getBySlug(slug)
    if (p?.type === 'template') setPost(p as TemplatePost)
  }, [slug])

  if (!post) return (
    <>
      <Navbar />
      <main className="pt-16 min-h-screen flex items-center justify-center">
        <p className="font-mono text-[11px] tracking-[0.1em] uppercase text-subtle">Not found</p>
      </main>
    </>
  )

  return (
    <>
      <Navbar />
      <main className="pt-16">
        {post.featuredImage && (
          <div className="w-full h-72 overflow-hidden border-b border-[rgba(10,10,10,0.12)]">
            <img src={post.featuredImage} alt={post.title} className="w-full h-full object-cover" />
          </div>
        )}

        <div className="px-6 md:px-12 py-16 border-b border-[rgba(10,10,10,0.12)]">
          <div className="flex items-center gap-4 font-mono text-[11px] tracking-[0.1em] uppercase text-muted mb-6">
            <Link href="/templates" className="hover:text-ink transition-colors">Templates</Link>
            <span>/</span>
            <span>{post.category}</span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div>
              <h1 className="font-serif text-[clamp(36px,4vw,64px)] leading-[1.1] tracking-[-0.02em] mb-4">{post.title}</h1>
              <p className="text-[16px] text-muted leading-relaxed max-w-2xl">{post.description}</p>
              <div className="flex flex-wrap gap-2 mt-6">
                {post.techStack.map(t => (
                  <span key={t} className="font-mono text-[10px] tracking-[0.08em] uppercase text-muted border border-[rgba(10,10,10,0.12)] px-2.5 py-1">
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div className="shrink-0 border border-[rgba(10,10,10,0.12)] p-8 min-w-[200px]">
              <div className="font-mono text-[10px] tracking-[0.1em] uppercase text-subtle mb-1">Price</div>
              <div className={`font-serif text-[40px] mb-6 ${post.isFree ? 'text-[#4a7c59]' : 'text-ink'}`}>
                {post.isFree ? 'Free' : `$${post.price}`}
              </div>
              <a
                href={post.downloadUrl || '#'}
                className="block text-center bg-ink text-canvas font-mono text-[11px] tracking-[0.1em] uppercase px-6 py-3.5 hover:bg-accent hover:text-ink transition-all"
              >
                {post.isFree ? 'Download Free' : 'Buy Now'}
              </a>
            </div>
          </div>
        </div>

        <div className="px-6 md:px-12 py-16 max-w-3xl">
          <div className="post-content text-[15px] leading-[1.75]"
            dangerouslySetInnerHTML={{ __html: post.content }} />
        </div>
      </main>
      <Footer />
    </>
  )
}
