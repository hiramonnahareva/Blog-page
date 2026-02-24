'use client'
// src/app/blog/[slug]/page.tsx
import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { PostStore } from '@/lib/store'
import { BlogPost } from '@/types/posts'
import { format } from 'date-fns'
import Link from 'next/link'

export default function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>()
  const [post, setPost] = useState<BlogPost | null>(null)

  useEffect(() => {
    const p = PostStore.getBySlug(slug)
    if (p?.type === 'blog') setPost(p as BlogPost)
  }, [slug])

  if (!post) return (
    <>
      <Navbar />
      <main className="pt-16 min-h-screen flex items-center justify-center">
        <p className="font-mono text-[11px] tracking-[0.1em] uppercase text-subtle">Post not found</p>
      </main>
    </>
  )

  return (
    <>
      <Navbar />
      <main className="pt-16">
        {/* Hero */}
        <div className="border-b border-[rgba(10,10,10,0.12)]">
          {post.featuredImage && (
            <div className="w-full h-72 md:h-96 overflow-hidden">
              <img src={post.featuredImage} alt={post.title} className="w-full h-full object-cover" />
            </div>
          )}
          <div className="px-6 md:px-12 py-16 max-w-4xl">
            <div className="flex items-center gap-4 font-mono text-[11px] tracking-[0.1em] uppercase text-muted mb-6">
              <Link href="/blog" className="hover:text-ink transition-colors">Blog</Link>
              <span>/</span>
              <span>{post.category}</span>
            </div>
            <h1 className="font-serif text-[clamp(36px,4vw,64px)] leading-[1.1] tracking-[-0.02em] mb-6">{post.title}</h1>
            <p className="text-[16px] text-muted leading-relaxed mb-8 max-w-2xl">{post.description}</p>
            <div className="flex items-center gap-6 font-mono text-[11px] tracking-[0.08em] uppercase text-subtle">
              <span>{post.author}</span>
              <span>·</span>
              <span>{format(new Date(post.createdAt), 'MMMM d, yyyy')}</span>
              <span>·</span>
              <span>{post.readingTime} min read</span>
            </div>
            {post.tags?.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-6">
                {post.tags.map(t => (
                  <span key={t} className="font-mono text-[10px] tracking-[0.08em] uppercase text-muted border border-[rgba(10,10,10,0.12)] px-2.5 py-1">
                    {t}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px]">
          <div className="px-6 md:px-12 py-16 border-r border-[rgba(10,10,10,0.12)]">
            <div
              className="post-content max-w-2xl text-[15px] leading-[1.75] text-ink"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          </div>
          {/* Sidebar */}
          <aside className="px-8 py-16 space-y-10">
            <div>
              <h3 className="font-mono text-[10px] tracking-[0.12em] uppercase text-subtle mb-4">Author</h3>
              <p className="font-serif text-[18px]">{post.author}</p>
            </div>
            {post.tags?.length > 0 && (
              <div>
                <h3 className="font-mono text-[10px] tracking-[0.12em] uppercase text-subtle mb-4">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {post.tags.map(t => (
                    <span key={t} className="font-mono text-[10px] tracking-[0.08em] uppercase text-muted border border-[rgba(10,10,10,0.12)] px-2.5 py-1">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            )}
            <div>
              <h3 className="font-mono text-[10px] tracking-[0.12em] uppercase text-subtle mb-4">Category</h3>
              <p className="text-[14px] text-muted">{post.category}</p>
            </div>
          </aside>
        </div>
      </main>
      <Footer />
    </>
  )
}
