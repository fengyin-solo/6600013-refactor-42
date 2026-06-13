export interface ExportOptions {
  svgContent: string
  width: number
  height: number
  seed: number
}

function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}

export function exportSvgFile({ svgContent, seed }: Pick<ExportOptions, 'svgContent' | 'seed'>) {
  const blob = new Blob([svgContent], { type: 'image/svg+xml' })
  triggerDownload(blob, `art-${seed}.svg`)
}

export function exportPngFile({ svgContent, width, height, seed }: ExportOptions): Promise<void> {
  return new Promise((resolve, reject) => {
    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height
    const ctx = canvas.getContext('2d')
    if (!ctx) {
      reject(new Error('Canvas 2D context unavailable'))
      return
    }
    const img = new Image()
    const svgBlob = new Blob([svgContent], { type: 'image/svg+xml' })
    const url = URL.createObjectURL(svgBlob)
    img.onload = () => {
      ctx.drawImage(img, 0, 0)
      URL.revokeObjectURL(url)
      canvas.toBlob(blob => {
        if (!blob) {
          reject(new Error('PNG blob creation failed'))
          return
        }
        triggerDownload(blob, `art-${seed}.png`)
        resolve()
      }, 'image/png')
    }
    img.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error('SVG image load failed'))
    }
    img.src = url
  })
}
