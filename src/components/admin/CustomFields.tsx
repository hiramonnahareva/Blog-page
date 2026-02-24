'use client'
// src/components/admin/CustomFields.tsx
import { PostType, AnyPost, BlogPost, CaseStudy, ServicePost, TemplatePost } from '@/types/posts'

interface Props {
  type: PostType
  data: Partial<AnyPost>
  onChange: (field: string, value: unknown) => void
}

// Shared small input styles
const inputCls = 'w-full border border-[rgba(10,10,10,0.15)] bg-white px-3 py-2.5 text-[14px] font-sans text-ink placeholder:text-subtle focus:outline-none focus:border-ink transition-colors'
const labelCls = 'block font-mono text-[10px] tracking-[0.1em] uppercase text-muted mb-1.5'

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className={labelCls}>{label}</label>
      {children}
    </div>
  )
}

export default function CustomFields({ type, data, onChange }: Props) {
  // ── BLOG ────────────────────────────────────────────
  if (type === 'blog') {
    const d = data as Partial<BlogPost>
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Field label="Author">
          <input className={inputCls} placeholder="e.g. James Osei" value={d.author ?? ''} onChange={e => onChange('author', e.target.value)} />
        </Field>
        <Field label="Category">
          <input className={inputCls} placeholder="e.g. Architecture" value={d.category ?? ''} onChange={e => onChange('category', e.target.value)} />
        </Field>
        <Field label="Reading Time (minutes)">
          <input className={inputCls} type="number" min={1} placeholder="8" value={d.readingTime ?? ''} onChange={e => onChange('readingTime', Number(e.target.value))} />
        </Field>
        <Field label="Tags (comma separated)">
          <input className={inputCls} placeholder="Next.js, SaaS, TypeScript" value={d.tags?.join(', ') ?? ''} onChange={e => onChange('tags', e.target.value.split(',').map(t => t.trim()).filter(Boolean))} />
        </Field>
        <div className="md:col-span-2">
          <Field label="SEO Meta Title">
            <input className={inputCls} placeholder="Overrides page title in search results" value={d.seoTitle ?? ''} onChange={e => onChange('seoTitle', e.target.value)} />
          </Field>
        </div>
        <div className="md:col-span-2">
          <Field label="SEO Meta Description">
            <textarea rows={2} className={inputCls} placeholder="160 character summary for search results" value={d.seoDescription ?? ''} onChange={e => onChange('seoDescription', e.target.value)} />
          </Field>
        </div>
      </div>
    )
  }

  // ── CASE STUDY ──────────────────────────────────────
  if (type === 'case-study') {
    const d = data as Partial<CaseStudy>
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Field label="Client Name">
          <input className={inputCls} placeholder="Acme Inc." value={d.clientName ?? ''} onChange={e => onChange('clientName', e.target.value)} />
        </Field>
        <Field label="Industry">
          <input className={inputCls} placeholder="FinTech" value={d.industry ?? ''} onChange={e => onChange('industry', e.target.value)} />
        </Field>
        <Field label="Project Duration">
          <input className={inputCls} placeholder="4 months" value={d.projectDuration ?? ''} onChange={e => onChange('projectDuration', e.target.value)} />
        </Field>
        <Field label="Technologies (comma separated)">
          <input className={inputCls} placeholder="Next.js, Prisma, PostgreSQL" value={d.technologies?.join(', ') ?? ''} onChange={e => onChange('technologies', e.target.value.split(',').map(t => t.trim()).filter(Boolean))} />
        </Field>
        <div className="md:col-span-2">
          <Field label="Results (one per line)">
            <textarea rows={3} className={inputCls} placeholder={"Churn reduced from 8% → 2.1%\nLoad time 4.2s → 0.8s\n+40% DAU"} value={d.results?.join('\n') ?? ''} onChange={e => onChange('results', e.target.value.split('\n').filter(Boolean))} />
          </Field>
        </div>
        <div className="md:col-span-2 border-t border-[rgba(10,10,10,0.08)] pt-5">
          <p className={`${labelCls} mb-4`}>Testimonial (optional)</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="md:col-span-2">
              <Field label="Quote">
                <textarea rows={2} className={inputCls} placeholder="Client quote here…" value={d.testimonial?.quote ?? ''} onChange={e => onChange('testimonial', { ...d.testimonial, quote: e.target.value })} />
              </Field>
            </div>
            <Field label="Author Name">
              <input className={inputCls} placeholder="Jane Doe" value={d.testimonial?.author ?? ''} onChange={e => onChange('testimonial', { ...d.testimonial, author: e.target.value })} />
            </Field>
            <Field label="Author Role">
              <input className={inputCls} placeholder="CTO, Acme Inc." value={d.testimonial?.role ?? ''} onChange={e => onChange('testimonial', { ...d.testimonial, role: e.target.value })} />
            </Field>
          </div>
        </div>
      </div>
    )
  }

  // ── SERVICE ─────────────────────────────────────────
  if (type === 'service') {
    const d = data as Partial<ServicePost>
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Field label="Pricing (display text)">
          <input className={inputCls} placeholder="From $8,000" value={d.pricing ?? ''} onChange={e => onChange('pricing', e.target.value)} />
        </Field>
        <Field label="Target Audience">
          <input className={inputCls} placeholder="Startups building digital products" value={d.targetAudience ?? ''} onChange={e => onChange('targetAudience', e.target.value)} />
        </Field>
        <Field label="CTA Button Label">
          <input className={inputCls} placeholder="Start a project" value={d.ctaLabel ?? ''} onChange={e => onChange('ctaLabel', e.target.value)} />
        </Field>
        <Field label="CTA Link">
          <input className={inputCls} placeholder="/contact" value={d.ctaLink ?? ''} onChange={e => onChange('ctaLink', e.target.value)} />
        </Field>
        <div className="md:col-span-2">
          <Field label="Deliverables (one per line)">
            <textarea rows={3} className={inputCls} placeholder={"Source code\nDocumentation\n30-day support"} value={d.deliverables?.join('\n') ?? ''} onChange={e => onChange('deliverables', e.target.value.split('\n').filter(Boolean))} />
          </Field>
        </div>
        <div className="md:col-span-2 border-t border-[rgba(10,10,10,0.08)] pt-5">
          <p className={`${labelCls} mb-4`}>Features (up to 6)</p>
          {(d.features ?? [{ title: '', description: '' }]).map((f, i) => (
            <div key={i} className="grid grid-cols-[1fr_2fr_auto] gap-3 mb-3 items-start">
              <input className={inputCls} placeholder={`Feature ${i+1} title`} value={f.title} onChange={e => {
                const updated = [...(d.features ?? [])]
                updated[i] = { ...f, title: e.target.value }
                onChange('features', updated)
              }} />
              <input className={inputCls} placeholder="Short description" value={f.description} onChange={e => {
                const updated = [...(d.features ?? [])]
                updated[i] = { ...f, description: e.target.value }
                onChange('features', updated)
              }} />
              <button
                type="button"
                onClick={() => onChange('features', (d.features ?? []).filter((_, j) => j !== i))}
                className="mt-px px-3 py-2.5 border border-[rgba(10,10,10,0.12)] text-muted hover:text-ink hover:border-ink text-[12px] transition-colors"
              >
                ✕
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={() => onChange('features', [...(d.features ?? []), { title: '', description: '' }])}
            className="font-mono text-[10px] tracking-[0.1em] uppercase text-muted border border-dashed border-[rgba(10,10,10,0.2)] px-4 py-2 hover:border-ink hover:text-ink transition-colors"
          >
            + Add Feature
          </button>
        </div>
      </div>
    )
  }

  // ── TEMPLATE ────────────────────────────────────────
  if (type === 'template') {
    const d = data as Partial<TemplatePost>
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Field label="Template Category">
          <input className={inputCls} placeholder="Full-stack / Frontend / E-commerce" value={d.category ?? ''} onChange={e => onChange('category', e.target.value)} />
        </Field>
        <Field label="Tech Stack (comma separated)">
          <input className={inputCls} placeholder="Next.js, Prisma, Stripe" value={d.techStack?.join(', ') ?? ''} onChange={e => onChange('techStack', e.target.value.split(',').map(t => t.trim()).filter(Boolean))} />
        </Field>
        <Field label="Download / Repo URL">
          <input className={inputCls} type="url" placeholder="https://github.com/..." value={d.downloadUrl ?? ''} onChange={e => onChange('downloadUrl', e.target.value)} />
        </Field>
        <div className="flex items-center gap-6 pt-1">
          <label className="flex items-center gap-2.5 cursor-pointer">
            <input type="checkbox" checked={d.isFree ?? false} onChange={e => onChange('isFree', e.target.checked)} className="w-4 h-4 accent-ink" />
            <span className="font-mono text-[11px] tracking-[0.08em] uppercase text-muted">Free template</span>
          </label>
        </div>
        {!d.isFree && (
          <Field label="Price (USD)">
            <input className={inputCls} type="number" min={0} placeholder="79" value={d.price ?? ''} onChange={e => onChange('price', Number(e.target.value))} />
          </Field>
        )}
      </div>
    )
  }

  return null
}
