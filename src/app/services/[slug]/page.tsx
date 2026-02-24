'use client'
// src/app/services/[slug]/page.tsx
import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { PostStore } from '@/lib/store'
import { ServicePost } from '@/types/posts'
import Link from 'next/link'

export default function ServicePage() {
  const { slug } = useParams<{ slug: string }>()
  const [post, setPost] = useState<ServicePost | null>(null)

  useEffect(() => {
    const p = PostStore.getBySlug(slug)
    if (p?.type === 'service') setPost(p as ServicePost)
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
          <div className="w-full h-64 overflow-hidden border-b border-[rgba(10,10,10,0.12)]">
            <img src={post.featuredImage} alt={post.title} className="w-full h-full object-cover" />
          </div>
        )}
        <div className="px-6 md:px-12 py-16 border-b border-[rgba(10,10,10,0.12)]">
          <div className="flex items-center gap-4 font-mono text-[11px] tracking-[0.1em] uppercase text-muted mb-6">
            <Link href="/services" className="hover:text-ink transition-colors">Services</Link>
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div>
              <h1 className="font-serif text-[clamp(36px,4vw,64px)] leading-[1.1] tracking-[-0.02em] mb-4">{post.title}</h1>
              <p className="text-[16px] text-muted leading-relaxed max-w-2xl">{post.description}</p>
            </div>
            {post.pricing && (
              <div className="shrink-0 border border-[rgba(10,10,10,0.12)] px-8 py-6">
                <div className="font-mono text-[10px] tracking-[0.1em] uppercase text-subtle mb-1">Starting from</div>
                <div className="font-serif text-[32px]">{post.pricing}</div>
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px]">
          <div className="px-6 md:px-12 py-16 border-r border-[rgba(10,10,10,0.12)]">
            {/* Content */}
            <div className="post-content max-w-2xl text-[15px] leading-[1.75] mb-16"
              dangerouslySetInnerHTML={{ __html: post.content }} />

            {/* Features */}
            {post.features?.length > 0 && (
              <div>
                <h2 className="font-serif text-[28px] mb-8">What&apos;s included</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {post.features.map((f, i) => (
                    <div key={i} className="border border-[rgba(10,10,10,0.12)] p-6">
                      <h3 className="font-mono text-[11px] tracking-[0.1em] uppercase mb-2">{f.title}</h3>
                      <p className="text-[14px] text-muted leading-relaxed">{f.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <aside className="px-8 py-16 space-y-10">
            {post.deliverables?.length > 0 && (
              <div>
                <h3 className="font-mono text-[10px] tracking-[0.12em] uppercase text-subtle mb-4">Deliverables</h3>
                <ul className="space-y-2.5">
                  {post.deliverables.map((d, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-accent mt-1">→</span>
                      <span className="text-[14px]">{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {post.targetAudience && (
              <div>
                <h3 className="font-mono text-[10px] tracking-[0.12em] uppercase text-subtle mb-2">For</h3>
                <p className="text-[14px] text-muted leading-relaxed">{post.targetAudience}</p>
              </div>
            )}
            <div className="border-t border-[rgba(10,10,10,0.12)] pt-8">
              <Link href={post.ctaLink} className="block text-center bg-ink text-canvas font-mono text-[11px] tracking-[0.1em] uppercase px-8 py-4 hover:bg-accent hover:text-ink transition-all">
                {post.ctaLabel}
              </Link>
            </div>
          </aside>
        </div>
      </main>
      <Footer />
    </>
  )
}
