'use client'
// src/app/admin/posts/[id]/page.tsx
import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import Navbar from '@/components/layout/Navbar'
import PostEditor from '@/components/admin/PostEditor'
import { PostStore } from '@/lib/store'
import { AnyPost } from '@/types/posts'

export default function EditPostPage() {
  const { id } = useParams<{ id: string }>()
  const [post, setPost] = useState<AnyPost | null | undefined>(undefined)

  useEffect(() => {
    const p = PostStore.getById(id)
    setPost(p ?? null)
  }, [id])

  if (post === undefined) return (
    <>
      <Navbar />
      <div className="pt-16 min-h-screen flex items-center justify-center">
        <p className="font-mono text-[11px] tracking-[0.1em] uppercase text-subtle">Loading…</p>
      </div>
    </>
  )

  if (post === null) return (
    <>
      <Navbar />
      <div className="pt-16 min-h-screen flex items-center justify-center">
        <p className="font-mono text-[11px] tracking-[0.1em] uppercase text-subtle">Post not found</p>
      </div>
    </>
  )

  return (
    <>
      <Navbar />
      <div className="pt-16 min-h-screen bg-canvas">
        <div className="flex items-center gap-4 px-6 md:px-12 py-6 border-b border-[rgba(10,10,10,0.12)]">
          <a href="/admin/posts" className="font-mono text-[11px] tracking-[0.1em] uppercase text-muted hover:text-ink transition-colors">
            ← All posts
          </a>
          <span className="text-subtle">/</span>
          <h1 className="font-serif text-[24px] line-clamp-1">Edit: {post.title}</h1>
        </div>
        <div className="px-6 md:px-12 py-10">
          <PostEditor existing={post} />
        </div>
      </div>
    </>
  )
}
