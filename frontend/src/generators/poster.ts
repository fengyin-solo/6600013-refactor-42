import type { DesignParams, PatternType } from '../types'
import {
  createRng,
  generateSpiral,
  generateFractal,
  generateWave,
  generateCircles,
  generateNoise,
  generateVoronoi,
} from './patterns'
import type { PatternGenerator } from './patterns'

const GENERATORS: Record<PatternType, PatternGenerator> = {
  spiral: generateSpiral,
  fractal: generateFractal,
  wave: generateWave,
  circles: generateCircles,
  noise: generateNoise,
  voronoi: generateVoronoi,
}

export function buildPosterSvg(params: DesignParams): string {
  const { width, height, pattern, iterations, scale, palette, strokeWidth, opacity, bgColor, rotation, seed } = params
  const rng = createRng(seed)
  const generate = GENERATORS[pattern]
  const content = generate(width, height, iterations, scale, palette, rng, strokeWidth, opacity)
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <rect width="${width}" height="${height}" fill="${bgColor}"/>
  <g transform="rotate(${rotation},${width / 2},${height / 2})">${content}</g>
</svg>`
}
