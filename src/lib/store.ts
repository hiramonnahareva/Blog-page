// src/lib/store.ts
// Client-side localStorage store (swap for a DB/API in production)

import { v4 as uuidv4 } from 'uuid'
import slugify from 'slugify'
import {
  AnyPost,
  BlogPost,
  CaseStudy,
  ServicePost,
  TemplatePost,
  PostType,
} from '@/types/posts'

const STORAGE_KEY = 'codeform_posts'

// ── Seed data ─────────────────────────────────────────
const SEED_POSTS: AnyPost[] = [
  // BLOG
  {
    id: 'blog-1',
    type: 'blog',
    title: 'Building Scalable Multi-Tenant SaaS with Next.js 14',
    slug: 'building-scalable-multi-tenant-saas-nextjs-14',
    description:
      'A deep dive into designing database schemas, auth flows, and deployment pipelines for multi-tenant applications at scale.',
    featuredImage: '',
    content:
      '<h2>Introduction</h2><p>Multi-tenancy is one of the most requested architectural patterns for SaaS products. In this post we explore how to structure a Next.js 14 app to support it cleanly.</p><h2>Database Design</h2><p>The key is row-level security (RLS) in PostgreSQL combined with a tenant context that flows through every query via Prisma middleware.</p><h2>Auth Flow</h2><p>We use NextAuth.js with a custom tenant resolver that reads the subdomain and maps it to a workspace ID before the session is issued.</p>',
    published: true,
    createdAt: new Date('2024-11-15').toISOString(),
    updatedAt: new Date('2024-11-15').toISOString(),
    author: 'James Osei',
    category: 'Architecture',
    tags: ['Next.js', 'SaaS', 'PostgreSQL', 'Multi-tenancy'],
    readingTime: 8,
    seoTitle: 'Multi-Tenant SaaS with Next.js 14 – Codeform',
    seoDescription: 'How to build a multi-tenant SaaS application with Next.js 14, Prisma and PostgreSQL.',
  } as BlogPost,
  {
    id: 'blog-2',
    type: 'blog',
    title: 'Why We Switched from Tailwind to CSS Variables',
    slug: 'switched-from-tailwind-to-css-variables',
    description:
      'After three large projects, we found a hybrid approach that gives us the speed of utility-first with the clarity of custom properties.',
    featuredImage: '',
    content:
      '<h2>The Problem</h2><p>Tailwind is fast to prototype with, but at scale the class lists become unmaintainable and theming is painful.</p><h2>Our Solution</h2><p>We define a CSS variable layer for all tokens (colors, spacing, type scales) and use Tailwind only for layout utilities.</p>',
    published: true,
    createdAt: new Date('2024-12-02').toISOString(),
    updatedAt: new Date('2024-12-02').toISOString(),
    author: 'Sara Vega',
    category: 'Design Systems',
    tags: ['CSS', 'Tailwind', 'Design Tokens'],
    readingTime: 5,
  } as BlogPost,
  
  {
    id: 'blog-3',
    type: 'blog',
    title: 'Server Components vs Client Components: A Real-World Guide',
    slug: 'server-vs-client-components-real-world',
    description: "We benchmarked both across five production apps. Here's what the numbers actually look like and how we decide which to use.",
    featuredImage: '',
    content:
      '<h2>The Benchmark Setup</h2><p>We ran five Next.js 14 apps through Lighthouse and Web Vitals with and without server components in key spots.</p><h2>Results</h2><p>Server components reduced JS bundle size by an average of 34% and improved LCP by 180ms across the tested apps.</p>',
    published: true,
    createdAt: new Date('2025-01-10').toISOString(),
    updatedAt: new Date('2025-01-10').toISOString(),
    author: 'Marcus Lin',
    category: 'Performance',
    tags: ['Next.js', 'React', 'Performance', 'Server Components'],
    readingTime: 11,
  } as BlogPost,

  // CASE STUDIES
  {
    id: 'case-1',
    type: 'case-study',
    title: 'Fintrack — Personal Finance Dashboard',
    slug: 'fintrack-personal-finance-dashboard',
    description:
      'A real-time financial dashboard giving users instant visibility into spending, savings and investment performance.',
    featuredImage: '',
    content:
      '<h2>The Brief</h2><p>Fintrack came to us with a legacy Rails app that was slow, hard to maintain and churning users at 8% monthly. They needed a full rebuild.</p><h2>Our Approach</h2><p>We moved to a Next.js + tRPC + Prisma stack. Real-time data is streamed via SSE. Charts use Recharts with server-computed data.</p><h2>Outcome</h2><p>Churn dropped to 2.1% in 90 days. Page load improved from 4.2 s to 0.8 s. The client reported a 40% increase in daily active users.</p>',
    published: true,
    createdAt: new Date('2024-10-05').toISOString(),
    updatedAt: new Date('2024-10-05').toISOString(),
    clientName: 'Fintrack Inc.',
    industry: 'FinTech',
    projectDuration: '4 months',
    results: ['Churn reduced from 8% → 2.1%', 'Load time 4.2s → 0.8s', '+40% DAU'],
    technologies: ['Next.js', 'tRPC', 'Prisma', 'PostgreSQL', 'Recharts'],
    testimonial: {
      quote: 'Codeform delivered beyond our expectations. The new dashboard is fast, clean and our users love it.',
      author: 'Kwame Asante',
      role: 'CTO, Fintrack Inc.',
    },
  } as CaseStudy,
  {
    id: 'case-2',
    type: 'case-study',
    title: 'Nucleus — SaaS Analytics Platform',
    slug: 'nucleus-saas-analytics-platform',
    description:
      'End-to-end analytics platform for B2B SaaS companies tracking product engagement, revenue and support metrics.',
    featuredImage: '',
    content:
      '<h2>Challenge</h2><p>Nucleus needed to aggregate data from 12 third-party APIs (Stripe, Intercom, Mixpanel etc.) into a single dashboard with sub-second queries.</p><h2>Solution</h2><p>We built a data pipeline using Edge Functions for ingestion and ClickHouse for OLAP queries. The frontend is Next.js App Router with Suspense boundaries for progressive loading.</p>',
    published: true,
    createdAt: new Date('2025-02-01').toISOString(),
    updatedAt: new Date('2025-02-01').toISOString(),
    clientName: 'Nucleus Labs',
    industry: 'SaaS',
    projectDuration: '6 months',
    results: ['12 API sources unified', 'Query time <200ms', 'Launched to 3,000 beta users'],
    technologies: ['Next.js', 'ClickHouse', 'Edge Functions', 'Stripe', 'Mixpanel'],
  } as CaseStudy,

  // SERVICES
  {
    id: 'service-1',
    type: 'service',
    title: 'Web Development',
    slug: 'web-development',
    description:
      'Full-stack web applications built with modern frameworks, optimized for performance and scalability from day one.',
    featuredImage: '',
    content:
      '<h2>What We Build</h2><p>From marketing sites to complex SaaS applications. We specialise in Next.js, React and Node.js backends with PostgreSQL databases.</p><h2>Our Process</h2><p>Discovery → Architecture → Design → Build → QA → Deploy → Handoff. Every engagement includes documentation and a 30-day support window.</p>',
    published: true,
    createdAt: new Date('2024-01-01').toISOString(),
    updatedAt: new Date('2024-01-01').toISOString(),
    pricing: 'From $8,000',
    deliverables: ['Source code', 'Deployment pipeline', 'Documentation', '30-day support'],
    targetAudience: 'Startups and scale-ups building digital products',
    ctaLabel: 'Start a project',
    ctaLink: '#contact',
    features: [
      { title: 'Next.js App Router', description: 'Modern SSR, SSG and streaming with the latest Next.js architecture.' },
      { title: 'TypeScript First', description: 'Every project is fully typed for maintainability and developer confidence.' },
      { title: 'CI/CD Included', description: 'GitHub Actions pipelines with staging and production environments on Vercel or Railway.' },
    ],
  } as ServicePost,
  {
    id: 'service-2',
    type: 'service',
    title: 'API & Backend Systems',
    slug: 'api-backend-systems',
    description:
      'Robust REST and GraphQL APIs, microservices, and cloud-native backends that scale with your growth.',
    featuredImage: '',
    content:
      '<h2>Backend Expertise</h2><p>We design and build APIs that are fast, secure and easy to consume. From simple REST endpoints to complex event-driven architectures.</p>',
    published: true,
    createdAt: new Date('2024-01-01').toISOString(),
    updatedAt: new Date('2024-01-01').toISOString(),
    pricing: 'From $6,000',
    deliverables: ['API design document', 'OpenAPI spec', 'Auth implementation', 'Rate limiting'],
    targetAudience: 'Teams needing reliable backend infrastructure',
    ctaLabel: 'Discuss your API',
    ctaLink: '#contact',
    features: [
      { title: 'REST & GraphQL', description: 'We design the right API style for your use case and consumers.' },
      { title: 'Auth & Security', description: 'JWT, OAuth 2.0, RBAC — all security patterns implemented correctly.' },
      { title: 'Scalable Infrastructure', description: 'Auto-scaling deployments on AWS, GCP or Railway.' },
    ],
  } as ServicePost,

  // TEMPLATES
  {
    id: 'tmpl-1',
    type: 'template',
    title: 'SaaS Boilerplate',
    slug: 'saas-boilerplate',
    description:
      'Production-ready SaaS starter with auth, billing, multi-tenancy and admin panel — ship your MVP in days not weeks.',
    featuredImage: '',
    content:
      '<h2>Whats Included</h2><ul><li>Next.js 14 App Router</li><li>Prisma + PostgreSQL schema</li><li>NextAuth.js with Google & GitHub</li><li>Stripe subscriptions & webhooks</li><li>Shadcn/ui component library</li><li>Admin dashboard</li><li>Email with Resend</li></ul>',
    published: true,
    createdAt: new Date('2025-01-20').toISOString(),
    updatedAt: new Date('2025-01-20').toISOString(),
    downloadUrl: '#',
    previewImages: [],
    techStack: ['Next.js', 'Prisma', 'Stripe', 'NextAuth', 'PostgreSQL'],
    category: 'Full-stack',
    isFree: false,
    price: 79,
  } as TemplatePost,
  {
    id: 'tmpl-2',
    type: 'template',
    title: 'Dev Portfolio',
    slug: 'dev-portfolio',
    description:
      'Minimal, fast and beautifully designed portfolio template for developers. MDX blog, project showcase and contact form included.',
    featuredImage: '',
    content:
      '<h2>Features</h2><ul><li>Next.js 14 + MDX blog</li><li>Framer Motion animations</li><li>Dark/light mode</li><li>Contact form via Resend</li><li>100/100 Lighthouse score</li></ul>',
    published: true,
    createdAt: new Date('2025-02-05').toISOString(),
    updatedAt: new Date('2025-02-05').toISOString(),
    downloadUrl: '#',
    previewImages: [],
    techStack: ['Next.js', 'Framer Motion', 'MDX', 'Tailwind'],
    category: 'Frontend',
    isFree: true,
  } as TemplatePost,
  {
    id: 'tmpl-3',
    type: 'template',
    title: 'Agency Site',
    slug: 'agency-site',
    description:
      'High-impact agency website with Sanity CMS, GSAP animations, case studies and service pages — ready to customise.',
    featuredImage: '',
    content:
      '<h2>Whats Included</h2><ul><li>Next.js 14 + Sanity v3</li><li>GSAP scroll animations</li><li>Case study post type</li><li>Service pages</li><li>Blog with categories</li></ul>',
    published: true,
    createdAt: new Date('2025-02-15').toISOString(),
    updatedAt: new Date('2025-02-15').toISOString(),
    downloadUrl: '#',
    previewImages: [],
    techStack: ['Next.js', 'Sanity', 'GSAP', 'Tailwind'],
    category: 'Full-stack',
    isFree: false,
    price: 129,
  } as TemplatePost,
  {
    id: 'tmpl-4',
    type: 'template',
    title: 'Commerce Starter',
    slug: 'commerce-starter',
    description:
      'Headless e-commerce starter built on Medusa.js with a polished Next.js storefront, cart, checkout and order management.',
    featuredImage: '',
    content:
      '<h2>Features</h2><ul><li>Medusa.js backend</li><li>Next.js 14 storefront</li><li>Stripe payments</li><li>Order management</li><li>Product variants & inventory</li></ul>',
    published: true,
    createdAt: new Date('2025-03-01').toISOString(),
    updatedAt: new Date('2025-03-01').toISOString(),
    downloadUrl: '#',
    previewImages: [],
    techStack: ['Next.js', 'Medusa', 'Stripe', 'Tailwind'],
    category: 'E-commerce',
    isFree: false,
    price: 99,
  } as TemplatePost,
]

// ── Storage helpers ───────────────────────────────────
function getAll(): AnyPost[] {
  if (typeof window === 'undefined') return SEED_POSTS
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_POSTS))
      return SEED_POSTS
    }
    return JSON.parse(raw) as AnyPost[]
  } catch {
    return SEED_POSTS
  }
}

function save(posts: AnyPost[]) {
  if (typeof window === 'undefined') return
  localStorage.setItem(STORAGE_KEY, JSON.stringify(posts))
}

// ── Public API ────────────────────────────────────────
export const PostStore = {
  getAll,

  getByType<T extends AnyPost>(type: PostType): T[] {
    return getAll().filter(p => p.type === type) as T[]
  },

  getBySlug(slug: string): AnyPost | undefined {
    return getAll().find(p => p.slug === slug)
  },

  getById(id: string): AnyPost | undefined {
    return getAll().find(p => p.id === id)
  },

  create(data: Omit<AnyPost, 'id' | 'slug' | 'createdAt' | 'updatedAt'>): AnyPost {
    const now = new Date().toISOString()
    const post: AnyPost = {
      ...data,
      id: uuidv4(),
      slug: slugify(data.title, { lower: true, strict: true }),
      createdAt: now,
      updatedAt: now,
    } as AnyPost
    const all = getAll()
    save([...all, post])
    return post
  },

  update(id: string, data: Partial<AnyPost>): AnyPost | null {
    const all = getAll()
    const idx = all.findIndex(p => p.id === id)
    if (idx === -1) return null
    const updated = {
      ...all[idx],
      ...data,
      id,
      updatedAt: new Date().toISOString(),
      slug: data.title
        ? slugify(data.title, { lower: true, strict: true })
        : all[idx].slug,
    } as AnyPost
    all[idx] = updated
    save(all)
    return updated
  },

  delete(id: string): boolean {
    const all = getAll()
    const filtered = all.filter(p => p.id !== id)
    if (filtered.length === all.length) return false
    save(filtered)
    return true
  },
}
