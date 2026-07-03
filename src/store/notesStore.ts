import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { v4 as uuidv4 } from 'uuid'
import type { Note, Tag } from '@/types/note'
import { TAG_COLORS } from '@/types/note'

interface NotesState {
  notes: Note[]
  tags: Tag[]
  searchQuery: string
  selectedTagFilter: string | null
  currentNoteId: string | null

  addNote: () => string
  updateNote: (id: string, updates: Partial<Pick<Note, 'title' | 'content' | 'markdown' | 'tags' | 'whiteboard'>>) => void
  deleteNote: (id: string) => void
  setCurrentNote: (id: string | null) => void

  addTag: (name: string) => string
  deleteTag: (id: string) => void
  renameTag: (id: string, name: string) => void

  setSearchQuery: (query: string) => void
  setSelectedTagFilter: (tagId: string | null) => void

  getFilteredNotes: () => Note[]
}

export const useNotesStore = create<NotesState>()(
  persist(
    (set, get) => ({
      notes: [],
      tags: [],
      searchQuery: '',
      selectedTagFilter: null,
      currentNoteId: null,

      addNote: () => {
        const id = uuidv4()
        const now = Date.now()
        const note: Note = {
          id,
          title: 'Untitled Note',
          content: '',
          markdown: '',
          tags: [],
          whiteboard: null,
          createdAt: now,
          updatedAt: now,
        }
        set((state) => ({ notes: [note, ...state.notes], currentNoteId: id }))
        return id
      },

      updateNote: (id, updates) => {
        set((state) => ({
          notes: state.notes.map((note) =>
            note.id === id
              ? { ...note, ...updates, updatedAt: Date.now() }
              : note
          ),
        }))
      },

      deleteNote: (id) => {
        set((state) => ({
          notes: state.notes.filter((note) => note.id !== id),
          currentNoteId: state.currentNoteId === id ? null : state.currentNoteId,
        }))
      },

      setCurrentNote: (id) => set({ currentNoteId: id }),

      addTag: (name) => {
        const id = uuidv4()
        const colorIndex = get().tags.length % TAG_COLORS.length
        const tag: Tag = { id, name, color: TAG_COLORS[colorIndex] }
        set((state) => ({ tags: [...state.tags, tag] }))
        return id
      },

      deleteTag: (id) => {
        set((state) => ({
          tags: state.tags.filter((tag) => tag.id !== id),
          notes: state.notes.map((note) => ({
            ...note,
            tags: note.tags.filter((t) => t !== id),
          })),
        }))
      },

      renameTag: (id, name) => {
        set((state) => ({
          tags: state.tags.map((tag) => (tag.id === id ? { ...tag, name } : tag)),
        }))
      },

      setSearchQuery: (query) => set({ searchQuery: query }),
      setSelectedTagFilter: (tagId) => set({ selectedTagFilter: tagId }),

      getFilteredNotes: () => {
        const { notes, searchQuery, selectedTagFilter } = get()
        return notes.filter((note) => {
          const matchesSearch =
            !searchQuery ||
            note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            note.content.toLowerCase().includes(searchQuery.toLowerCase())
          const matchesTag =
            !selectedTagFilter || note.tags.includes(selectedTagFilter)
          return matchesSearch && matchesTag
        })
      },
    }),
    {
      name: 'note-app-storage',
    }
  )
)
