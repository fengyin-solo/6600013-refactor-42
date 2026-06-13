import { useEffect, useRef } from 'react'
import { useDesignStore } from '../store/design'
import { buildPosterSvg } from '../generators/poster'
import type { DesignParams } from '../types'

export default function ArtCanvas() {
  const containerRef = useRef<HTMLDivElement>(null)
  const store = useDesignStore()

  useEffect(() => {
    const params: DesignParams = {
      pattern: store.pattern,
      seed: store.seed,
      iterations: store.iterations,
      scale: store.scale,
      rotation: store.rotation,
      strokeWidth: store.strokeWidth,
      opacity: store.opacity,
      bgColor: store.bgColor,
      palette: store.palette,
      width: store.width,
      height: store.height,
    }
    const svg = buildPosterSvg(params)
    store.setSvgContent(svg)
    if (containerRef.current) {
      containerRef.current.innerHTML = svg
    }
  }, [store.pattern, store.seed, store.iterations, store.scale, store.rotation,
      store.strokeWidth, store.opacity, store.bgColor, store.palette, store.width, store.height])

  return (
    <div
      ref={containerRef}
      className="shadow-2xl rounded border border-gray-700"
      style={{ maxWidth: '100%', maxHeight: '100%', overflow: 'hidden' }}
    />
  )
}
