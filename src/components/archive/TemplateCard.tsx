// src/components/archive/TemplateCard.tsx
import Link from 'next/link'
import { TemplatePost } from '@/types/posts'

interface Props { post: TemplatePost; index?: number }

export default function TemplateCard({ post, index = 0 }: Props) {
  const delays = ['', 'delay-100', 'delay-200', 'delay-300']
  const delay = delays[index % 4]

  return (
    <Link
      href={`/templates/${post.slug}`}
      className={`group block text-ink no-underline border-r border-b border-[rgba(10,10,10,0.12)] animate-fade-up ${delay}`}
    >
      {/* Preview */}
      <div className="h-48 bg-ink relative overflow-hidden flex items-center justify-center">
        {post.featuredImage ? (
          <img src={post.featuredImage} alt={post.title} className="w-full h-full object-cover" />
        ) : (
          <>
            <div className="absolute inset-0 grid grid-cols-6 grid-rows-6 gap-px opacity-[0.06]">
              {Array.from({length:36}).map((_,i) => <div key={i} className="bg-canvas" />)}
            </div>
            <span className="font-mono text-[10px] tracking-[0.1em] uppercase text-[rgba(255,255,255,0.25)] relative z-10">
              {post.category}
            </span>
          </>
        )}
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-accent flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <span className="font-mono text-[11px] tracking-[0.1em] uppercase text-ink font-medium">
            Preview →
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="p-6">
        <h3 className="font-serif text-[18px] mb-1.5">{post.title}</h3>
        <div className="font-mono text-[10px] tracking-[0.08em] uppercase text-muted mb-4">
          {post.techStack.slice(0, 3).join(' · ')}
        </div>
        <p className="text-[13px] text-muted leading-relaxed mb-4 line-clamp-2">{post.description}</p>
        <div className="flex items-center justify-between border-t border-[rgba(10,10,10,0.12)] pt-4">
          <span className={`font-mono text-[13px] font-medium ${post.isFree ? 'text-[#4a7c59]' : 'text-ink'}`}>
            {post.isFree ? 'Free' : `$${post.price}`}
          </span>
          <span className="font-mono text-[10px] tracking-[0.08em] uppercase text-subtle">{post.category}</span>
        </div>
      </div>
    </Link>
  )
}
