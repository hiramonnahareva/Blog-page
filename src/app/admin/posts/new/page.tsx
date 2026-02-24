// src/app/admin/posts/new/page.tsx
import Navbar from '@/components/layout/Navbar'
import PostEditor from '@/components/admin/PostEditor'

export default function NewPostPage() {
  return (
    <>
      <Navbar />
      <div className="pt-16 min-h-screen bg-canvas">
        <div className="flex items-center gap-4 px-6 md:px-12 py-6 border-b border-[rgba(10,10,10,0.12)]">
          <a href="/admin/posts" className="font-mono text-[11px] tracking-[0.1em] uppercase text-muted hover:text-ink transition-colors">
            ← All posts
          </a>
          <span className="text-subtle">/</span>
          <h1 className="font-serif text-[24px]">New Post</h1>
        </div>
        <div className="px-6 md:px-12 py-10">
          <PostEditor />
        </div>
      </div>
    </>
  )
}
