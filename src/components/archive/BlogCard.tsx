// src/components/archive/BlogCard.tsx
import Link from 'next/link'
import { BlogPost } from '@/types/posts'
import { format } from 'date-fns'

interface Props { post: BlogPost; index?: number }

export default function BlogCard({ post, index = 0 }: Props) {
  const delays = ['', 'delay-100', 'delay-200', 'delay-300']
  const delay = delays[index % 4]

  return (
    <Link
      href={`/blog/${post.slug}`}
      className={`group block border-r border-b border-[rgba(10,10,10,0.12)] text-ink no-underline hover:bg-[#f0ede6] transition-colors animate-fade-up ${delay}`}
    >
      {/* Featured image */}
      <div className="h-48 bg-ink overflow-hidden relative flex items-center justify-center">
        {post.featuredImage ? (
          <img src={post.featuredImage} alt={post.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500" />
        ) : (
          <>
            <div className="absolute inset-0" style={{
              backgroundImage: 'repeating-linear-gradient(0deg,transparent,transparent 20px,rgba(255,255,255,0.03) 20px,rgba(255,255,255,0.03) 21px),repeating-linear-gradient(90deg,transparent,transparent 20px,rgba(255,255,255,0.03) 20px,rgba(255,255,255,0.03) 21px)'
            }} />
            <span className="font-mono text-[10px] tracking-[0.1em] uppercase text-[rgba(255,255,255,0.2)] relative z-10">
              Featured Image
            </span>
          </>
        )}
      </div>

      {/* Body */}
      <div className="p-8">
        <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-muted mb-3">
          {post.category}
        </div>
        <h3 className="font-serif text-[22px] leading-[1.25] mb-3">{post.title}</h3>
        <p className="text-[13px] text-muted leading-relaxed mb-6 line-clamp-2">{post.description}</p>

        {/* Meta */}
        <div className="flex justify-between items-center border-t border-[rgba(10,10,10,0.12)] pt-4">
          <span className="font-mono text-[10px] tracking-[0.08em] uppercase text-subtle">{post.author}</span>
          <span className="font-mono text-[10px] tracking-[0.08em] uppercase text-subtle">
            {post.readingTime} min · {format(new Date(post.createdAt), 'MMM yyyy')}
          </span>
        </div>
      </div>
    </Link>
  )
}
