# CODEFORM — Development Studio

A complete Next.js 14 (TypeScript) website for a programming agency with a Quill-powered CMS, custom post types, and archive sections.

## Stack

- **Next.js 14** App Router
- **TypeScript** throughout
- **Tailwind CSS** for styling
- **react-quill** for rich content editing
- **localStorage** data store (swap for Prisma/Supabase in production)
- **date-fns** for date formatting

---

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Run the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Project Structure

```
src/
├── app/
│   ├── page.tsx                   ← Homepage (hero + all archive previews)
│   ├── blog/
│   │   ├── page.tsx               ← Blog archive
│   │   └── [slug]/page.tsx        ← Single blog post
│   ├── case-studies/
│   │   ├── page.tsx               ← Case studies archive
│   │   └── [slug]/page.tsx        ← Single case study
│   ├── services/
│   │   ├── page.tsx               ← Services archive
│   │   └── [slug]/page.tsx        ← Single service
│   ├── templates/
│   │   ├── page.tsx               ← Templates archive
│   │   └── [slug]/page.tsx        ← Single template
│   └── admin/
│       └── posts/
│           ├── page.tsx           ← Post manager (list, filter, delete)
│           ├── new/page.tsx       ← Create new post
│           └── [id]/page.tsx      ← Edit existing post
├── components/
│   ├── admin/
│   │   ├── PostEditor.tsx         ← Main create/edit form
│   │   ├── CustomFields.tsx       ← Dynamic fields per post type
│   │   └── QuillEditor.tsx        ← Quill rich text wrapper
│   ├── archive/
│   │   ├── BlogCard.tsx           ← Blog card (image, title, description, author)
│   │   ├── CaseStudyRow.tsx       ← Case study list row
│   │   ├── ServiceCard.tsx        ← Service card with features
│   │   └── TemplateCard.tsx       ← Template card with pricing
│   └── layout/
│       ├── Navbar.tsx
│       └── Footer.tsx
├── lib/
│   └── store.ts                   ← localStorage CRUD store + seed data
└── types/
    └── posts.ts                   ← All TypeScript types
```

---

## Post Types & Custom Fields

### Blog Post
| Field | Type | Notes |
|---|---|---|
| author | string | Author name |
| category | string | e.g. Architecture |
| tags | string[] | Comma-separated in form |
| readingTime | number | Minutes |
| seoTitle | string | Optional |
| seoDescription | string | Optional |

### Case Study
| Field | Type | Notes |
|---|---|---|
| clientName | string | |
| industry | string | |
| projectDuration | string | e.g. 4 months |
| results | string[] | One per line in form |
| technologies | string[] | Comma-separated |
| testimonial | { quote, author, role } | Optional |

### Service
| Field | Type | Notes |
|---|---|---|
| pricing | string | Display text e.g. "From $8,000" |
| deliverables | string[] | One per line |
| targetAudience | string | |
| ctaLabel | string | Button text |
| ctaLink | string | Button URL |
| features | { title, description }[] | Up to 6, add/remove dynamically |

### Template
| Field | Type | Notes |
|---|---|---|
| category | string | e.g. Full-stack |
| techStack | string[] | Comma-separated |
| downloadUrl | string | GitHub / Gumroad URL |
| isFree | boolean | Toggles price field |
| price | number | USD, shown when not free |

---

## Admin

Navigate to `/admin/posts` from the Navbar ("Admin" link) or directly.

- **Filter** by post type using the tab bar
- **Create** a new post with `+ New Post` → select type → fill base + custom fields → Quill editor → Save & Publish or Save Draft
- **Edit** any post via the Edit button in the table
- **Delete** with confirmation dialog
- **View live** page via the View ↗ link

---

## Connecting to a Real Database (Production)

Replace `src/lib/store.ts` with API calls or Prisma queries:

```ts
// Example with Prisma
import { prisma } from '@/lib/prisma'

export const PostStore = {
  getAll: () => prisma.post.findMany(),
  getBySlug: (slug: string) => prisma.post.findUnique({ where: { slug } }),
  create: (data) => prisma.post.create({ data }),
  update: (id, data) => prisma.post.update({ where: { id }, data }),
  delete: (id) => prisma.post.delete({ where: { id } }),
}
```

The rest of the app is entirely decoupled from the storage layer.

---

## Archive → Single Post Connection

Every archive card connects to its single post page via the slug:

| Archive | Card Component | Single Page |
|---|---|---|
| `/blog` | `BlogCard` | `/blog/[slug]` |
| `/case-studies` | `CaseStudyRow` | `/case-studies/[slug]` |
| `/services` | `ServiceCard` | `/services/[slug]` |
| `/templates` | `TemplateCard` | `/templates/[slug]` |

The featured image, title, and description are all pulled from `BasePost` and rendered in every card automatically. Type-specific fields (author, client name, pricing etc.) are rendered conditionally per component.
