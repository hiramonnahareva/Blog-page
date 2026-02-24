'use client'
// src/components/admin/PostEditor.tsx
import { useState, useCallback } from 'react'
import dynamic from 'next/dynamic'
import { useRouter } from 'next/navigation'
import { PostType, AnyPost, POST_TYPE_LABELS } from '@/types/posts'
import { PostStore } from '@/lib/store'
import CustomFields from './CustomFields'

const QuillEditor = dynamic(() => import('./QuillEditor'), {
  ssr: false,
  loading: () => <div className="border border-[rgba(10,10,10,0.12)] h-64 flex items-center justify-center"><span className="font-mono text-[11px] tracking-[0.1em] uppercase text-subtle">Loading editor…</span></div>,
})

const POST_TYPES: PostType[] = ['blog', 'case-study', 'service', 'template']

const DEFAULT_DATA: Record<PostType, Partial<AnyPost>> = {
  blog:         { type: 'blog',        author: '', category: '', tags: [], readingTime: 5 },
  'case-study': { type: 'case-study',  clientName: '', industry: '', projectDuration: '', results: [], technologies: [] },
  service:      { type: 'service',     pricing: '', deliverables: [], targetAudience: '', ctaLabel: 'Get started', ctaLink: '#contact', features: [{ title: '', description: '' }] },
  template:     { type: 'template',    downloadUrl: '', previewImages: [], techStack: [], category: '', isFree: false },
}

interface Props { existing?: AnyPost }

export default function PostEditor({ existing }: Props) {
  const router = useRouter()
  const [saving, setSaving] = useState(false)
  const [postType, setPostType] = useState<PostType>(existing?.type ?? 'blog')
  const [formData, setFormData] = useState<Partial<AnyPost>>(
    existing ?? { ...DEFAULT_DATA['blog'], title: '', description: '', featuredImage: '', content: '', published: false }
  )

  const handleTypeChange = (t: PostType) => {
    setPostType(t)
    setFormData(prev => ({
      ...DEFAULT_DATA[t],
      title: prev.title,
      description: prev.description,
      featuredImage: prev.featuredImage,
      content: prev.content,
      published: prev.published ?? false,
    }))
  }

  const handleChange = useCallback((field: string, value: unknown) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }, [])

  const handleSave = async (publish: boolean) => {
    if (!formData.title?.trim()) { alert('Title is required'); return }
    setSaving(true)
    try {
      const payload = { ...formData, type: postType, published: publish } as Omit<AnyPost, 'id' | 'slug' | 'createdAt' | 'updatedAt'>
      if (existing) {
        PostStore.update(existing.id, payload)
      } else {
        PostStore.create(payload)
      }
      router.push('/admin/posts')
    } finally {
      setSaving(false)
    }
  }

  const inputCls = 'w-full border border-[rgba(10,10,10,0.15)] bg-white px-3 py-2.5 text-[14px] text-ink placeholder:text-subtle focus:outline-none focus:border-ink transition-colors'

  return (
    <div className="max-w-4xl mx-auto">
      {/* Post type selector */}
      <div className="flex gap-1 mb-8 p-1 border border-[rgba(10,10,10,0.12)] bg-white w-fit">
        {POST_TYPES.map(t => (
          <button
            key={t}
            type="button"
            onClick={() => handleTypeChange(t)}
            disabled={!!existing}
            className={`px-5 py-2 font-mono text-[11px] tracking-[0.08em] uppercase transition-all ${
              postType === t
                ? 'bg-ink text-canvas'
                : 'text-muted hover:text-ink disabled:cursor-not-allowed'
            }`}
          >
            {POST_TYPE_LABELS[t]}
          </button>
        ))}
      </div>

      <div className="space-y-8">
        {/* ── Base fields ── */}
        <section>
          <h2 className="font-mono text-[10px] tracking-[0.15em] uppercase text-subtle mb-5 flex items-center gap-3">
            <span className="w-5 h-px bg-subtle inline-block" />
            Base Fields
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block font-mono text-[10px] tracking-[0.1em] uppercase text-muted mb-1.5">Title *</label>
              <input
                className={`${inputCls} text-[18px] font-serif`}
                placeholder="Post title…"
                value={formData.title ?? ''}
                onChange={e => handleChange('title', e.target.value)}
              />
            </div>
            <div>
              <label className="block font-mono text-[10px] tracking-[0.1em] uppercase text-muted mb-1.5">Description / Excerpt</label>
              <textarea
                rows={2}
                className={inputCls}
                placeholder="Short description shown in archive cards…"
                value={formData.description ?? ''}
                onChange={e => handleChange('description', e.target.value)}
              />
            </div>
            <div>
              <label className="block font-mono text-[10px] tracking-[0.1em] uppercase text-muted mb-1.5">Featured Image URL</label>
              <input
                className={inputCls}
                type="url"
                placeholder="https://…"
                value={formData.featuredImage ?? ''}
                onChange={e => handleChange('featuredImage', e.target.value)}
              />
              {formData.featuredImage && (
                <div className="mt-2 h-32 w-full overflow-hidden border border-[rgba(10,10,10,0.12)]">
                  <img src={formData.featuredImage} alt="preview" className="w-full h-full object-cover" />
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ── Quill Content ── */}
        <section>
          <h2 className="font-mono text-[10px] tracking-[0.15em] uppercase text-subtle mb-5 flex items-center gap-3">
            <span className="w-5 h-px bg-subtle inline-block" />
            Content
          </h2>
          <QuillEditor
            value={formData.content ?? ''}
            onChange={val => handleChange('content', val)}
            placeholder="Write your full content here…"
          />
        </section>

        {/* ── Custom fields ── */}
        <section>
          <h2 className="font-mono text-[10px] tracking-[0.15em] uppercase text-subtle mb-5 flex items-center gap-3">
            <span className="w-5 h-px bg-subtle inline-block" />
            {POST_TYPE_LABELS[postType]} Fields
          </h2>
          <div className="border border-[rgba(10,10,10,0.12)] bg-white p-6">
            <CustomFields type={postType} data={formData} onChange={handleChange} />
          </div>
        </section>

        {/* ── Actions ── */}
        <div className="flex items-center gap-4 pt-4 border-t border-[rgba(10,10,10,0.12)]">
          <button
            type="button"
            onClick={() => handleSave(true)}
            disabled={saving}
            className="bg-ink text-canvas font-mono text-[11px] tracking-[0.1em] uppercase px-8 py-3 hover:bg-[#222] disabled:opacity-50 transition-colors"
          >
            {saving ? 'Saving…' : existing ? 'Update & Publish' : 'Save & Publish'}
          </button>
          <button
            type="button"
            onClick={() => handleSave(false)}
            disabled={saving}
            className="border border-[rgba(10,10,10,0.2)] text-muted font-mono text-[11px] tracking-[0.1em] uppercase px-8 py-3 hover:border-ink hover:text-ink disabled:opacity-50 transition-colors"
          >
            Save Draft
          </button>
          <button
            type="button"
            onClick={() => router.push('/admin/posts')}
            className="font-mono text-[11px] tracking-[0.1em] uppercase text-subtle hover:text-ink transition-colors ml-auto"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  )
}
