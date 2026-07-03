export interface Tag {
  id: string
  name: string
  color: string
}

export interface Note {
  id: string
  title: string
  content: string
  markdown: string
  tags: string[]
  whiteboard: string | null
  createdAt: number
  updatedAt: number
}

export const TAG_COLORS = [
  '#ef4444', '#f97316', '#eab308', '#22c55e', '#06b6d4',
  '#3b82f6', '#8b5cf6', '#ec4899', '#6b7280', '#14b8a6',
] as const
