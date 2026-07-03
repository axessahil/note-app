import { useEffect, useRef } from 'react'
import { Transformer } from 'markmap-lib'
import { Markmap } from 'markmap-view'

interface MindMapProps {
  markdown: string
  onClose: () => void
}

export function MindMap({ markdown, onClose }: MindMapProps) {
  const svgRef = useRef<SVGSVGElement>(null)
  const markmapRef = useRef<Markmap | null>(null)

  useEffect(() => {
    if (!svgRef.current || !markdown) return

    const transformer = new Transformer()
    const { root } = transformer.transform(markdown || '# Empty Note\nStart writing to see a mind map')

    if (markmapRef.current) {
      markmapRef.current.setData(root)
    } else {
      markmapRef.current = Markmap.create(svgRef.current, undefined, root)
    }
  }, [markdown])

  return (
    <div className="flex flex-col h-full bg-white">
      <div className="flex items-center justify-between p-3 border-b border-gray-200">
        <h2 className="text-sm font-semibold text-gray-700">Mind Map</h2>
        <button
          onClick={onClose}
          className="px-3 py-1 text-xs font-medium bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors"
        >
          Back to Editor
        </button>
      </div>
      <div className="flex-1 overflow-hidden">
        <svg ref={svgRef} className="w-full h-full" />
      </div>
    </div>
  )
}
