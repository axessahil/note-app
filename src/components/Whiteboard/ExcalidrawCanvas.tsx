import { useState, useCallback } from 'react'
import { Excalidraw, exportToBlob } from '@excalidraw/excalidraw'
import type { ExcalidrawImperativeAPI } from '@excalidraw/excalidraw/types/types'

interface ExcalidrawCanvasProps {
  initialData: string | null
  onSave: (data: string) => void
}

export function ExcalidrawCanvas({ initialData, onSave }: ExcalidrawCanvasProps) {
  const [excalidrawAPI, setExcalidrawAPI] = useState<ExcalidrawImperativeAPI | null>(null)

  const parsedInitial = initialData ? (() => { try { return JSON.parse(initialData) } catch { return null } })() : null

  const handleSave = useCallback(async () => {
    if (!excalidrawAPI) return
    const elements = excalidrawAPI.getSceneElements()
    const appState = excalidrawAPI.getAppState()
    const files = excalidrawAPI.getFiles()
    onSave(JSON.stringify({ elements, appState: { viewBackgroundColor: appState.viewBackgroundColor }, files }))
  }, [excalidrawAPI, onSave])

  return (
    <div className="w-full h-full">
      <div className="absolute top-2 right-2 z-10">
        <button
          onClick={handleSave}
          className="px-3 py-1.5 text-xs font-medium bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors shadow-lg"
        >
          Save
        </button>
      </div>
      <Excalidraw
        excalidrawAPI={setExcalidrawAPI}
        initialData={parsedInitial || undefined}
        UIOptions={{
          canvasActions: {
            loadScene: false,
            export: { saveFileToDisk: false },
          },
        }}
      />
    </div>
  )
}
