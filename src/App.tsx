import { useState, useCallback } from 'react'
import { useNotesStore } from '@/store/notesStore'
import { NoteList } from '@/components/NoteList/NoteList'
import { NoteEditor } from '@/components/NoteEditor/NoteEditor'
import { MindMap } from '@/components/MindMap/MindMap'
import { Whiteboard } from '@/components/Whiteboard/Whiteboard'

type View = 'list' | 'editor' | 'mindmap' | 'whiteboard'

export default function App() {
  const { currentNoteId, notes, updateNote, setCurrentNote } = useNotesStore()
  const [view, setView] = useState<View>('list')

  const currentNote = notes.find((n) => n.id === currentNoteId)

  const handleSelectNote = useCallback((id: string) => {
    setCurrentNote(id)
    setView('editor')
  }, [setCurrentNote])

  const handleBack = useCallback(() => {
    setView('list')
  }, [])

  const handleShowMindMap = useCallback(() => {
    setView('mindmap')
  }, [])

  const handleShowWhiteboard = useCallback(() => {
    setView('whiteboard')
  }, [])

  const handleWhiteboardSave = useCallback(
    (data: string) => {
      if (currentNoteId) {
        updateNote(currentNoteId, { whiteboard: data })
      }
    },
    [currentNoteId, updateNote]
  )

  const isEditorView = view === 'editor' || view === 'mindmap' || view === 'whiteboard'

  return (
    <div className="h-screen flex bg-gray-100 overflow-hidden">
      {/* Sidebar - hidden on mobile when editor is open */}
      <div
        className={`bg-white border-r border-gray-200 shadow-sm flex-shrink-0 ${
          isEditorView ? 'hidden md:flex md:flex-col md:w-72' : 'w-full md:w-72 md:flex md:flex-col'
        }`}
      >
        <NoteList onSelectNote={handleSelectNote} />
      </div>

      {/* Main content */}
      <div className={`flex-1 flex flex-col min-w-0 ${isEditorView ? 'flex' : 'hidden md:flex'}`}>
        {/* Mobile back button */}
        <div className="md:hidden flex items-center p-2 border-b border-gray-200 bg-white">
          <button
            onClick={handleBack}
            className="flex items-center gap-1 px-3 py-1.5 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 12L6 8L11 4" />
            </svg>
            Notes
          </button>
        </div>

        <div className="flex-1 overflow-hidden">
          {view === 'editor' && currentNoteId && (
            <NoteEditor
              noteId={currentNoteId}
              onShowMindMap={handleShowMindMap}
              onShowWhiteboard={handleShowWhiteboard}
            />
          )}
          {view === 'mindmap' && currentNote && (
            <MindMap markdown={currentNote.markdown} onClose={() => setView('editor')} />
          )}
          {view === 'whiteboard' && currentNoteId && (
            <Whiteboard
              initialData={currentNote?.whiteboard || null}
              onSave={handleWhiteboardSave}
              onClose={() => setView('editor')}
            />
          )}
        </div>
      </div>
    </div>
  )
}
