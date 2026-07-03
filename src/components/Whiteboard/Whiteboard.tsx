import { lazy, Suspense } from 'react'

const ExcalidrawWrapper = lazy(() =>
  import('./ExcalidrawCanvas').then((m) => ({ default: m.ExcalidrawCanvas }))
)

interface WhiteboardProps {
  initialData: string | null
  onSave: (data: string) => void
  onClose: () => void
}

export function Whiteboard({ initialData, onSave, onClose }: WhiteboardProps) {
  return (
    <div className="flex flex-col h-full bg-white">
      <div className="flex items-center justify-between p-3 border-b border-gray-200 z-10">
        <h2 className="text-sm font-semibold text-gray-700">Whiteboard</h2>
        <div className="flex gap-2">
          <button
            onClick={onClose}
            className="px-3 py-1 text-xs font-medium bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors"
          >
            Back to Editor
          </button>
        </div>
      </div>
      <div className="flex-1 relative">
        <Suspense
          fallback={
            <div className="flex items-center justify-center h-full text-gray-400">
              Loading whiteboard...
            </div>
          }
        >
          <ExcalidrawWrapper initialData={initialData} onSave={onSave} />
        </Suspense>
      </div>
    </div>
  )
}
