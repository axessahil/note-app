import { useState, useRef, useEffect } from 'react'
import { useNotesStore } from '@/store/notesStore'
import type { Tag } from '@/types/note'

interface TagPickerProps {
  selectedTags: string[]
  onChange: (tagIds: string[]) => void
}

export function TagPicker({ selectedTags, onChange }: TagPickerProps) {
  const { tags, addTag, deleteTag } = useNotesStore()
  const [isAdding, setIsAdding] = useState(false)
  const [newTagName, setNewTagName] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (isAdding && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isAdding])

  const handleAddTag = () => {
    if (newTagName.trim()) {
      const id = addTag(newTagName.trim())
      onChange([...selectedTags, id])
      setNewTagName('')
      setIsAdding(false)
    }
  }

  const toggleTag = (tagId: string) => {
    if (selectedTags.includes(tagId)) {
      onChange(selectedTags.filter((id) => id !== tagId))
    } else {
      onChange([...selectedTags, tagId])
    }
  }

  return (
    <div className="flex flex-wrap gap-1.5 items-center">
      {tags.map((tag: Tag) => {
        const isSelected = selectedTags.includes(tag.id)
        return (
          <button
            key={tag.id}
            onClick={() => toggleTag(tag.id)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium transition-all border"
            style={{
              backgroundColor: isSelected ? tag.color : 'transparent',
              borderColor: tag.color,
              color: isSelected ? '#fff' : tag.color,
            }}
          >
            {tag.name}
            {isSelected && (
              <span className="ml-0.5 opacity-70 hover:opacity-100" onClick={(e) => { e.stopPropagation(); deleteTag(tag.id) }}>
                x
              </span>
            )}
          </button>
        )
      })}

      {isAdding ? (
        <div className="flex items-center gap-1">
          <input
            ref={inputRef}
            type="text"
            value={newTagName}
            onChange={(e) => setNewTagName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleAddTag()
              if (e.key === 'Escape') { setIsAdding(false); setNewTagName('') }
            }}
            onBlur={handleAddTag}
            placeholder="Tag name..."
            className="px-2 py-1 text-xs border rounded-md bg-transparent outline-none w-24"
          />
        </div>
      ) : (
        <button
          onClick={() => setIsAdding(true)}
          className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border border-dashed border-gray-300 text-gray-500 hover:border-gray-400 hover:text-gray-600 transition-colors"
        >
          + Tag
        </button>
      )}
    </div>
  )
}
