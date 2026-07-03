import { useCallback, useEffect, useRef } from 'react'
import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Placeholder from '@tiptap/extension-placeholder'
import Highlight from '@tiptap/extension-highlight'
import TaskList from '@tiptap/extension-task-list'
import TaskItem from '@tiptap/extension-task-item'
import Link from '@tiptap/extension-link'
import Underline from '@tiptap/extension-underline'
import { Markdown } from '@tiptap/markdown'
import { useNotesStore } from '@/store/notesStore'
import { EditorToolbar } from './EditorToolbar'
import { TagPicker } from '@/components/TagPicker/TagPicker'

interface NoteEditorProps {
  noteId: string
  onShowMindMap: () => void
  onShowWhiteboard: () => void
}

export function NoteEditor({ noteId, onShowMindMap, onShowWhiteboard }: NoteEditorProps) {
  const { notes, updateNote } = useNotesStore()
  const note = notes.find((n) => n.id === noteId)
  const titleRef = useRef<HTMLInputElement>(null)
  const saveTimeoutRef = useRef<ReturnType<typeof setTimeout>>()

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: { levels: [1, 2, 3] },
      }),
      Placeholder.configure({
        placeholder: 'Start writing...',
      }),
      Highlight,
      TaskList,
      TaskItem.configure({
        nested: true,
      }),
      Link.configure({
        openOnClick: false,
      }),
      Underline,
      Markdown,
    ],
    content: note?.content || '',
    onUpdate: ({ editor }) => {
      if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current)
      saveTimeoutRef.current = setTimeout(() => {
        const html = editor.getHTML()
        const md = editor.storage.markdown.getMarkdown()
        updateNote(noteId, { content: html, markdown: md })
      }, 300)
    },
  })

  useEffect(() => {
    if (editor && note && editor.getHTML() !== note.content) {
      editor.commands.setContent(note.content || '')
    }
  }, [noteId])

  const handleTitleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      updateNote(noteId, { title: e.target.value })
    },
    [noteId, updateNote]
  )

  const handleTagChange = useCallback(
    (tagIds: string[]) => {
      updateNote(noteId, { tags: tagIds })
    },
    [noteId, updateNote]
  )

  if (!note) return <div className="p-8 text-gray-500">Note not found</div>

  return (
    <div className="flex flex-col h-full bg-white">
      <div className="flex items-center justify-between p-3 border-b border-gray-200">
        <div className="flex gap-2">
          <button
            onClick={onShowMindMap}
            className="px-3 py-1.5 text-xs font-medium bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
          >
            Mind Map
          </button>
          <button
            onClick={onShowWhiteboard}
            className="px-3 py-1.5 text-xs font-medium bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
          >
            Whiteboard
          </button>
        </div>
        <span className="text-xs text-gray-400">
          {new Date(note.updatedAt).toLocaleString()}
        </span>
      </div>

      <div className="p-4 border-b border-gray-200">
        <input
          ref={titleRef}
          type="text"
          value={note.title}
          onChange={handleTitleChange}
          placeholder="Note title..."
          className="w-full text-2xl font-bold outline-none placeholder:text-gray-300 bg-transparent"
        />
      </div>

      <div className="px-4 py-2 border-b border-gray-200">
        <TagPicker selectedTags={note.tags} onChange={handleTagChange} />
      </div>

      <EditorToolbar editor={editor} />

      <div className="flex-1 overflow-y-auto">
        <EditorContent editor={editor} className="min-h-[400px]" />
      </div>
    </div>
  )
}
