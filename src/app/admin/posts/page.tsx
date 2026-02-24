'use client'
// src/app/admin/posts/page.tsx
import { useEffect, useState } from 'react'
import Link from 'next/link'
import Navbar from '@/components/layout/Navbar'
import { PostStore } from '@/lib/store'
import { AnyPost, PostType, POST_TYPE_LABELS, POST_TYPE_ROUTES } from '@/types/posts'
import { format } from 'date-fns'

const TYPE_COLORS: Record<PostType, string> = {
  blog:         'bg-blue-50 text-blue-700 border-blue-200',
  'case-study': 'bg-purple-50 text-purple-700 border-purple-200',
  service:      'bg-amber-50 text-amber-700 border-amber-200',
  template:     'bg-green-50 text-green-700 border-green-200',
}

export default function AdminPostsPage() {
  const [posts, setPosts] = useState<AnyPost[]>([])
  const [filter, setFilter] = useState<PostType | 'all'>('all')

  const load = () => {
    const all = PostStore.getAll().sort((a, b) =>
      new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    )
    setPosts(all)
  }

  useEffect(() => { load() }, [])

  const handleDelete = (id: string, title: string) => {
    if (!confirm(`Delete "${title}"? This cannot be undone.`)) return
    PostStore.delete(id)
    load()
  }

  const filtered = filter === 'all' ? posts : posts.filter(p => p.type === filter)
  const counts: Record<string, number> = { all: posts.length }
  posts.forEach(p => { counts[p.type] = (counts[p.type] ?? 0) + 1 })

  return (
    <>
      <Navbar />
      <div className="pt-16 min-h-screen bg-canvas">
        {/* Top bar */}
        <div className="flex items-center justify-between px-6 md:px-12 py-6 border-b border-[rgba(10,10,10,0.12)]">
          <div>
            <h1 className="font-serif text-[28px] leading-none mb-0.5">All Posts</h1>
            <p className="font-mono text-[11px] tracking-[0.08em] uppercase text-muted">{posts.length} total entries</p>
          </div>
          <Link
            href="/admin/posts/new"
            className="bg-ink text-canvas font-mono text-[11px] tracking-[0.1em] uppercase px-6 py-3 hover:bg-accent hover:text-ink transition-all"
          >
            + New Post
          </Link>
        </div>

        {/* Filter tabs */}
        <div className="flex items-center gap-1 px-6 md:px-12 py-4 border-b border-[rgba(10,10,10,0.12)] overflow-x-auto">
          {(['all', 'blog', 'case-study', 'service', 'template'] as const).map(t => (
            <button
              key={t}
              onClick={() => setFilter(t)}
              className={`flex items-center gap-2 px-4 py-2 font-mono text-[11px] tracking-[0.08em] uppercase transition-colors whitespace-nowrap ${
                filter === t
                  ? 'bg-ink text-canvas'
                  : 'text-muted hover:text-ink border border-transparent hover:border-[rgba(10,10,10,0.12)]'
              }`}
            >
              {t === 'all' ? 'All' : POST_TYPE_LABELS[t]}
              <span className={`text-[10px] ${filter === t ? 'text-[rgba(255,255,255,0.5)]' : 'text-subtle'}`}>
                {counts[t] ?? 0}
              </span>
            </button>
          ))}
        </div>

        {/* Table */}
        <div className="px-6 md:px-12 py-8">
          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <p className="font-mono text-[11px] tracking-[0.1em] uppercase text-subtle mb-4">No posts found</p>
              <Link href="/admin/posts/new" className="font-mono text-[11px] tracking-[0.1em] uppercase text-ink underline">
                Create your first post
              </Link>
            </div>
          ) : (
            <div className="border border-[rgba(10,10,10,0.12)]">
              {/* Header */}
              <div className="hidden md:grid grid-cols-[2fr_120px_100px_140px_160px] gap-4 px-6 py-3 border-b border-[rgba(10,10,10,0.12)] bg-[rgba(10,10,10,0.02)]">
                {['Title','Type','Status','Updated','Actions'].map(h => (
                  <span key={h} className="font-mono text-[10px] tracking-[0.1em] uppercase text-subtle">{h}</span>
                ))}
              </div>

              {filtered.map((post, i) => (
                <div
                  key={post.id}
                  className={`grid grid-cols-1 md:grid-cols-[2fr_120px_100px_140px_160px] gap-4 items-center px-6 py-4 ${
                    i < filtered.length - 1 ? 'border-b border-[rgba(10,10,10,0.08)]' : ''
                  } hover:bg-[rgba(10,10,10,0.02)] transition-colors`}
                >
                  {/* Title */}
                  <div>
                    <p className="font-medium text-[14px] line-clamp-1">{post.title}</p>
                    <p className="font-mono text-[10px] tracking-[0.06em] text-subtle mt-0.5 line-clamp-1">
                      {POST_TYPE_ROUTES[post.type]}/{post.slug}
                    </p>
                  </div>

                  {/* Type badge */}
                  <span className={`font-mono text-[10px] tracking-[0.08em] uppercase border px-2 py-0.5 w-fit ${TYPE_COLORS[post.type]}`}>
                    {POST_TYPE_LABELS[post.type]}
                  </span>

                  {/* Status */}
                  <span className={`font-mono text-[10px] tracking-[0.08em] uppercase ${post.published ? 'text-[#4a7c59]' : 'text-subtle'}`}>
                    {post.published ? '● Live' : '○ Draft'}
                  </span>

                  {/* Date */}
                  <span className="font-mono text-[11px] text-subtle">
                    {format(new Date(post.updatedAt), 'MMM d, yyyy')}
                  </span>

                  {/* Actions */}
                  <div className="flex items-center gap-3">
                    <Link
                      href={`/admin/posts/${post.id}`}
                      className="font-mono text-[10px] tracking-[0.1em] uppercase text-muted hover:text-ink border border-[rgba(10,10,10,0.15)] px-3 py-1.5 hover:border-ink transition-colors"
                    >
                      Edit
                    </Link>
                    <Link
                      href={`${POST_TYPE_ROUTES[post.type]}/${post.slug}`}
                      target="_blank"
                      className="font-mono text-[10px] tracking-[0.1em] uppercase text-muted hover:text-ink transition-colors"
                    >
                      View ↗
                    </Link>
                    <button
                      onClick={() => handleDelete(post.id, post.title)}
                      className="font-mono text-[10px] tracking-[0.1em] uppercase text-[rgba(200,0,0,0.4)] hover:text-red-600 transition-colors"
                    >
                      Del
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  )
}
