// src/types/posts.ts

export type PostType = 'blog' | 'case-study' | 'service' | 'template'

export interface BasePost {
  id: string
  type: PostType
  title: string
  slug: string
  description: string
  featuredImage: string
  content: string        // Quill HTML
  published: boolean
  createdAt: string
  updatedAt: string
}

// ── Blog ─────────────────────────────────────────────
export interface BlogPost extends BasePost {
  type: 'blog'
  author: string
  category: string
  tags: string[]
  readingTime: number
  seoTitle?: string
  seoDescription?: string
}

// ── Case Study ────────────────────────────────────────
export interface CaseStudy extends BasePost {
  type: 'case-study'
  clientName: string
  industry: string
  projectDuration: string
  results: string[]
  technologies: string[]
  testimonial?: {
    quote: string
    author: string
    role: string
  }
}

// ── Service ───────────────────────────────────────────
export interface ServicePost extends BasePost {
  type: 'service'
  pricing?: string
  deliverables: string[]
  targetAudience: string
  ctaLabel: string
  ctaLink: string
  features: { title: string; description: string }[]
}

// ── Template ──────────────────────────────────────────
export interface TemplatePost extends BasePost {
  type: 'template'
  downloadUrl: string
  previewImages: string[]
  techStack: string[]
  category: string
  isFree: boolean
  price?: number
}

export type AnyPost = BlogPost | CaseStudy | ServicePost | TemplatePost

// helpers
export const POST_TYPE_LABELS: Record<PostType, string> = {
  blog: 'Blog Post',
  'case-study': 'Case Study',
  service: 'Service',
  template: 'Template',
}

export const POST_TYPE_ROUTES: Record<PostType, string> = {
  blog: '/blog',
  'case-study': '/case-studies',
  service: '/services',
  template: '/templates',
}
