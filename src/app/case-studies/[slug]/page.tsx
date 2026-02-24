'use client'
// src/app/case-studies/[slug]/page.tsx
import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { PostStore } from '@/lib/store'
import { CaseStudy } from '@/types/posts'
import Link from 'next/link'

export default function CaseStudyPage() {
  const { slug } = useParams<{ slug: string }>()
  const [post, setPost] = useState<CaseStudy | null>(null)

  useEffect(() => {
    const p = PostStore.getBySlug(slug)
    if (p?.type === 'case-study') setPost(p as CaseStudy)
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
        {/* Hero */}
        {post.featuredImage && (
          <div className="w-full h-72 md:h-96 overflow-hidden border-b border-[rgba(10,10,10,0.12)]">
            <img src={post.featuredImage} alt={post.title} className="w-full h-full object-cover" />
          </div>
        )}
        <div className="px-6 md:px-12 py-16 border-b border-[rgba(10,10,10,0.12)]">
          <div className="flex items-center gap-4 font-mono text-[11px] tracking-[0.1em] uppercase text-muted mb-6">
            <Link href="/case-studies" className="hover:text-ink transition-colors">Case Studies</Link>
            <span>/</span>
            <span>{post.industry}</span>
          </div>
          <h1 className="font-serif text-[clamp(36px,4vw,64px)] leading-[1.1] tracking-[-0.02em] mb-6">{post.title}</h1>
          <p className="text-[16px] text-muted leading-relaxed max-w-2xl">{post.description}</p>
        </div>

        {/* Meta strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 border-b border-[rgba(10,10,10,0.12)]">
          {[['Client', post.clientName],['Industry', post.industry],['Duration', post.projectDuration],['Year', new Date(post.createdAt).getFullYear().toString()]].map(([l,v]) => (
            <div key={l} className="px-8 py-6 border-r border-[rgba(10,10,10,0.12)] last:border-r-0">
              <div className="font-mono text-[10px] tracking-[0.1em] uppercase text-subtle mb-1">{l}</div>
              <div className="font-serif text-[18px]">{v}</div>
            </div>
          ))}
        </div>

        {/* Body */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px]">
          <div className="px-6 md:px-12 py-16 border-r border-[rgba(10,10,10,0.12)]">
            <div className="post-content max-w-2xl text-[15px] leading-[1.75]" dangerouslySetInnerHTML={{ __html: post.content }} />
          </div>

          <aside className="px-8 py-16 space-y-10">
            {post.results?.length > 0 && (
              <div>
                <h3 className="font-mono text-[10px] tracking-[0.12em] uppercase text-subtle mb-4">Results</h3>
                <ul className="space-y-2.5">
                  {post.results.map((r, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-accent mt-1">→</span>
                      <span className="text-[14px] leading-relaxed">{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {post.technologies?.length > 0 && (
              <div>
                <h3 className="font-mono text-[10px] tracking-[0.12em] uppercase text-subtle mb-4">Stack</h3>
                <div className="flex flex-wrap gap-2">
                  {post.technologies.map(t => (
                    <span key={t} className="font-mono text-[10px] tracking-[0.08em] uppercase text-muted border border-[rgba(10,10,10,0.12)] px-2.5 py-1">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>

        {/* Testimonial */}
        {post.testimonial?.quote && (
          <div className="border-t border-[rgba(10,10,10,0.12)] px-6 md:px-12 py-16 bg-ink">
            <blockquote className="max-w-3xl mx-auto">
              <p className="font-serif text-[clamp(22px,3vw,36px)] text-canvas leading-[1.3] italic mb-8">"{post.testimonial.quote}"</p>
              <footer className="font-mono text-[11px] tracking-[0.1em] uppercase text-[rgba(255,255,255,0.4)]">
                — {post.testimonial.author}, {post.testimonial.role}
              </footer>
            </blockquote>
          </div>
        )}
      </main>
      <Footer />
    </>
  )
}
