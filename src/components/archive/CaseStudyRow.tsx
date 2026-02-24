// src/components/archive/CaseStudyRow.tsx
import Link from 'next/link'
import { CaseStudy } from '@/types/posts'

interface Props { post: CaseStudy; index?: number }

export default function CaseStudyRow({ post, index = 0 }: Props) {
  const delays = ['', 'delay-100', 'delay-200', 'delay-300']
  const delay = delays[index % 4]

  return (
    <Link
      href={`/case-studies/${post.slug}`}
      className={`group grid grid-cols-[60px_1fr] md:grid-cols-[80px_1fr_200px_160px] items-center gap-4 md:gap-8 px-6 md:px-12 py-8 border-b border-[rgba(10,10,10,0.12)] text-ink no-underline hover:bg-ink transition-colors relative animate-fade-up ${delay}`}
    >
      <span className="font-mono text-[11px] tracking-[0.1em] text-subtle group-hover:text-[rgba(255,255,255,0.3)] transition-colors">
        {String(index + 1).padStart(3, '0')}
      </span>
      <span className="font-serif text-[22px] md:text-[26px] group-hover:text-canvas transition-colors">
        {post.title}
      </span>
      <span className="hidden md:block font-mono text-[11px] tracking-[0.1em] uppercase text-muted group-hover:text-[rgba(255,255,255,0.5)] transition-colors">
        {post.clientName}
      </span>
      <span className="hidden md:block font-mono text-[11px] tracking-[0.1em] uppercase text-muted text-right group-hover:text-[rgba(255,255,255,0.5)] transition-colors">
        {post.industry}
      </span>
      <span className="absolute right-6 md:right-12 text-lg text-muted group-hover:text-accent group-hover:-rotate-45 transition-all">
        ↗
      </span>
    </Link>
  )
}
