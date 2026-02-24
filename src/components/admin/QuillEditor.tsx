'use client'
// src/components/admin/QuillEditor.tsx
import { useEffect, useRef } from 'react'

interface Props {
  value: string
  onChange: (val: string) => void
  placeholder?: string
}

const TOOLBAR_OPTIONS = [
  [{ header: [2, 3, false] }],
  ['bold', 'italic', 'underline', 'strike'],
  ['blockquote', 'code-block'],
  [{ list: 'ordered' }, { list: 'bullet' }],
  ['link', 'image'],
  ['clean'],
]

export default function QuillEditor({ value, onChange, placeholder }: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const quillRef = useRef<unknown>(null)
  const onChangeRef = useRef(onChange)
  onChangeRef.current = onChange

  useEffect(() => {
    if (!containerRef.current) return
    if (quillRef.current) return // already initialised

    // Dynamically import Quill to avoid SSR issues
    import('quill').then(({ default: Quill }) => {
      if (!containerRef.current) return

      const q = new Quill(containerRef.current, {
        theme: 'snow',
        placeholder: placeholder ?? 'Write your content here…',
        modules: { toolbar: TOOLBAR_OPTIONS },
      })

      // Set initial value
      if (value) {
        q.clipboard.dangerouslyPasteHTML(value)
      }

      q.on('text-change', () => {
        onChangeRef.current(q.root.innerHTML)
      })

      quillRef.current = q
    })
  }, []) // run once

  // Sync external value changes (e.g. loading an existing post)
  useEffect(() => {
    const q = quillRef.current as { root: HTMLElement; clipboard: { dangerouslyPasteHTML: (v: string) => void } } | null
    if (!q) return
    if (q.root.innerHTML !== value) {
      q.clipboard.dangerouslyPasteHTML(value ?? '')
    }
  }, [value])

  return (
    <div className="quill-wrapper">
      <link rel="stylesheet" href="https://cdn.quilljs.com/1.3.7/quill.snow.css" />
      <div ref={containerRef} />
    </div>
  )
}
