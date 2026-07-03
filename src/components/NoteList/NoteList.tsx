import { useNotesStore } from '@/store/notesStore'

interface NoteListProps {
  onSelectNote: (id: string) => void
}

export function NoteList({ onSelectNote }: NoteListProps) {
  const { notes, tags, searchQuery, selectedTagFilter, addNote, setSearchQuery, setSelectedTagFilter, getFilteredNotes } = useNotesStore()
  const filteredNotes = getFilteredNotes()

  return (
    <div className="flex flex-col h-full bg-gray-50">
      <div className="p-4 border-b border-gray-200 bg-white">
        <div className="flex items-center justify-between mb-3">
          <h1 className="text-xl font-bold text-gray-900">Notes</h1>
          <button
            onClick={addNote}
            className="px-4 py-2 text-sm font-medium bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
          >
            + New Note
          </button>
        </div>

        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search notes..."
          className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg outline-none focus:border-gray-400 bg-gray-50"
        />

        {tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-2">
            <button
              onClick={() => setSelectedTagFilter(null)}
              className={`px-2 py-0.5 rounded-full text-xs font-medium transition-colors ${
                !selectedTagFilter
                  ? 'bg-gray-900 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              All
            </button>
            {tags.map((tag) => (
              <button
                key={tag.id}
                onClick={() => setSelectedTagFilter(selectedTagFilter === tag.id ? null : tag.id)}
                className="px-2 py-0.5 rounded-full text-xs font-medium transition-colors border"
                style={{
                  backgroundColor: selectedTagFilter === tag.id ? tag.color : 'transparent',
                  borderColor: tag.color,
                  color: selectedTagFilter === tag.id ? '#fff' : tag.color,
                }}
              >
                {tag.name}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {filteredNotes.length === 0 ? (
          <div className="text-center py-12 text-gray-400">
            {notes.length === 0 ? (
              <>
                <p className="text-lg mb-2">No notes yet</p>
                <p className="text-sm">Click "+ New Note" to get started</p>
              </>
            ) : (
              <p>No notes match your search</p>
            )}
          </div>
        ) : (
          <div className="space-y-2">
            {filteredNotes.map((note) => (
              <button
                key={note.id}
                onClick={() => onSelectNote(note.id)}
                className="w-full text-left p-4 bg-white rounded-lg border border-gray-200 hover:border-gray-300 hover:shadow-sm transition-all"
              >
                <h3 className="font-semibold text-gray-900 mb-1 truncate">{note.title}</h3>
                <p className="text-sm text-gray-500 line-clamp-2 mb-2">
                  {note.content.replace(/<[^>]*>/g, '').slice(0, 120) || 'Empty note'}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex gap-1">
                    {note.tags.slice(0, 3).map((tagId) => {
                      const tag = tags.find((t) => t.id === tagId)
                      if (!tag) return null
                      return (
                        <span
                          key={tagId}
                          className="px-1.5 py-0.5 rounded text-[10px] font-medium"
                          style={{ backgroundColor: tag.color + '20', color: tag.color }}
                        >
                          {tag.name}
                        </span>
                      )
                    })}
                  </div>
                  <span className="text-[10px] text-gray-400">
                    {new Date(note.updatedAt).toLocaleDateString()}
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
