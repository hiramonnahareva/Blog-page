// src/components/archive/ServiceCard.tsx
import Link from 'next/link'
import { ServicePost } from '@/types/posts'

interface Props { post: ServicePost; index?: number }

export default function ServiceCard({ post, index = 0 }: Props) {
  const delays = ['', 'delay-100', 'delay-200', 'delay-300']
  const delay = delays[index % 4]

  return (
    <Link
      href={`/services/${post.slug}`}
      className={`group block p-10 border-r border-b border-[rgba(10,10,10,0.12)] text-ink no-underline hover:bg-ink transition-colors relative overflow-hidden animate-fade-up ${delay}`}
    >
      <div className="font-mono text-[11px] tracking-[0.1em] text-subtle mb-10 group-hover:text-[rgba(255,255,255,0.3)] transition-colors">
        {String(index + 1).padStart(2, '0')}
      </div>
      <h3 className="font-serif text-[28px] mb-4 leading-[1.2] group-hover:text-canvas transition-colors">
        {post.title}
      </h3>
      <p className="text-[14px] text-muted leading-relaxed mb-8 line-clamp-2 group-hover:text-[rgba(255,255,255,0.6)] transition-colors">
        {post.description}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-10">
        {post.features.slice(0,3).map(f => (
          <span
            key={f.title}
            className="font-mono text-[10px] tracking-[0.08em] uppercase text-muted border border-[rgba(10,10,10,0.12)] px-2.5 py-1 group-hover:text-[rgba(255,255,255,0.5)] group-hover:border-[rgba(255,255,255,0.15)] transition-colors"
          >
            {f.title}
          </span>
        ))}
      </div>

      {post.pricing && (
        <div className="font-mono text-[12px] tracking-[0.08em] text-muted group-hover:text-accent transition-colors mb-2">
          {post.pricing}
        </div>
      )}

      <span className="text-xl text-muted group-hover:text-accent group-hover:-rotate-45 inline-block transition-all">
        ↗
      </span>
    </Link>
  )
}
