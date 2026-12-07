import { useEffect, useRef } from 'react'

type GlyphMatrixProps = {
  /** Characters to randomly pick from. */
  glyphs?: string
  /** Cell size in px (also the font size). */
  cellSize?: number
  /** Probability (0-1) that a cell mutates each tick. */
  mutationRate?: number
  /** Tick interval in ms. */
  interval?: number
  /** Fade strength toward the bottom of the grid (0 = no fade). */
  fadeBottom?: number
  /** Any CSS colour. Defaults to the current theme accent. */
  color?: string
  className?: string
}

const DEFAULT_COLOR = '#5ccfc0'
const FALLBACK_RGBA = { r: 92, g: 207, b: 192, a: 1 }

function toRgba(color: string) {
  const probe = document.createElement('canvas')
  probe.width = 1
  probe.height = 1
  const context = probe.getContext('2d')
  if (!context) return FALLBACK_RGBA

  // Seed with a valid colour so an unparseable value keeps the fallback
  // instead of silently turning black.
  context.fillStyle = DEFAULT_COLOR
  context.fillStyle = color
  context.fillRect(0, 0, 1, 1)
  const [r, g, b, a] = context.getImageData(0, 0, 1, 1).data
  return { r, g, b, a: a / 255 }
}

/**
 * An animated field of subtly shifting glyphs drawn on a canvas.
 * Decorative by default: pointer events pass through and it is hidden from
 * assistive technology. Draws a single static frame when the visitor prefers
 * reduced motion or when scrolled out of view.
 */
export function GlyphMatrix({
  glyphs = '01·+*/<>[]{}#%&_=~^',
  cellSize = 14,
  mutationRate = 0.04,
  interval = 90,
  fadeBottom = 0.6,
  color,
  className = '',
}: GlyphMatrixProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const rgbaRef = useRef(FALLBACK_RGBA)
  const redrawRef = useRef<() => void>(() => {})

  // Resolve the colour and re-resolve it when the theme changes. Keeping the
  // colour in a ref lets a theme switch recolour without restarting the
  // animation loop; the redraw keeps a paused canvas correct too.
  useEffect(() => {
    const root = document.documentElement

    const resolve = () => {
      const cssColor =
        color ||
        getComputedStyle(root).getPropertyValue('--accent').trim() ||
        DEFAULT_COLOR
      rgbaRef.current = toRgba(cssColor)
      redrawRef.current()
    }

    resolve()

    if (color || typeof MutationObserver === 'undefined') return
    const observer = new MutationObserver(resolve)
    observer.observe(root, {
      attributes: true,
      attributeFilter: ['data-theme'],
    })
    return () => observer.disconnect()
  }, [color])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const context = canvas.getContext('2d')
    if (!context) return

    const motionQuery =
      typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null
    let reducedMotion = motionQuery?.matches ?? false

    let cols = 0
    let rows = 0
    let cells: string[] = []
    let alphas: number[] = []
    let frame = 0
    let lastTick = 0
    let looping = false
    let stopped = false
    let isVisible = true
    let pageVisible = !document.hidden

    const resize = () => {
      // The field is decorative and low-contrast; 2× is plenty and avoids
      // quadrupling fill cost on 3× displays.
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const width = canvas.clientWidth
      const height = canvas.clientHeight

      canvas.width = width * dpr
      canvas.height = height * dpr
      context.setTransform(dpr, 0, 0, dpr, 0, 0)

      cols = Math.ceil(width / cellSize)
      rows = Math.ceil(height / cellSize)

      const total = Math.max(cols * rows, 0)
      cells = new Array(total)
        .fill(0)
        .map(() => glyphs[Math.floor(Math.random() * glyphs.length)])
      alphas = new Array(total)
        .fill(0)
        .map(() => 0.05 + Math.random() * 0.35)
    }

    const draw = () => {
      const width = canvas.clientWidth
      const height = canvas.clientHeight
      context.clearRect(0, 0, width, height)
      context.font = `${cellSize - 2}px ui-monospace, SFMono-Regular, Menlo, monospace`
      context.textBaseline = 'top'

      const { r, g, b, a: colorAlpha } = rgbaRef.current
      for (let y = 0; y < rows; y++) {
        const fade = fadeBottom > 0 ? 1 - (y / rows) * fadeBottom : 1
        for (let x = 0; x < cols; x++) {
          const index = y * cols + x
          const alpha = alphas[index] * fade * colorAlpha
          context.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`
          context.fillText(cells[index], x * cellSize, y * cellSize)
        }
      }
    }

    // Repaint only the cells that mutated. A full redraw costs one fillText per
    // cell on every tick; this keeps the per-tick work proportional to the
    // ~4% of cells that actually change.
    const drawCell = (index: number) => {
      const x = index % cols
      const y = (index / cols) | 0
      const { r, g, b, a: colorAlpha } = rgbaRef.current
      const fade = fadeBottom > 0 ? 1 - (y / rows) * fadeBottom : 1
      const alpha = alphas[index] * fade * colorAlpha

      context.clearRect(x * cellSize, y * cellSize, cellSize, cellSize)
      context.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`
      context.fillText(cells[index], x * cellSize, y * cellSize)
    }

    redrawRef.current = draw

    const tick = (time: number) => {
      if (stopped || !isVisible || !pageVisible || reducedMotion) {
        looping = false
        frame = 0
        return
      }

      if (time - lastTick >= interval) {
        lastTick = time

        const total = cols * rows
        const mutations = Math.max(1, Math.floor(total * mutationRate))
        context.font = `${cellSize - 2}px ui-monospace, SFMono-Regular, Menlo, monospace`
        context.textBaseline = 'top'

        for (let n = 0; n < mutations; n++) {
          const index = Math.floor(Math.random() * total)
          cells[index] = glyphs[Math.floor(Math.random() * glyphs.length)]
          alphas[index] = 0.05 + Math.random() * 0.45
          drawCell(index)
        }
      }

      frame = requestAnimationFrame(tick)
    }

    const canAnimate = () =>
      !stopped && isVisible && pageVisible && !reducedMotion

    const startLoop = () => {
      if (looping || !canAnimate()) return
      looping = true
      lastTick = 0
      frame = requestAnimationFrame(tick)
    }

    const stopLoop = () => {
      looping = false
      cancelAnimationFrame(frame)
      frame = 0
    }

    const onMotionChange = (event: MediaQueryListEvent) => {
      reducedMotion = event.matches
      if (reducedMotion) {
        stopLoop()
        draw()
      } else {
        startLoop()
      }
    }

    resize()
    draw()
    startLoop()
    motionQuery?.addEventListener('change', onMotionChange)

    const onVisibilityChange = () => {
      pageVisible = !document.hidden
      lastTick = 0
      if (pageVisible) startLoop()
      else stopLoop()
    }
    document.addEventListener('visibilitychange', onVisibilityChange)

    const observer =
      typeof ResizeObserver === 'undefined'
        ? null
        : new ResizeObserver(() => {
            resize()
            draw()
          })
    observer?.observe(canvas)

    const intersectionObserver =
      typeof IntersectionObserver === 'undefined'
        ? null
        : new IntersectionObserver(
            ([entry]) => {
              isVisible = entry.isIntersecting
              if (isVisible) startLoop()
              else stopLoop()
            },
            { threshold: 0 },
          )
    intersectionObserver?.observe(canvas)

    return () => {
      stopped = true
      stopLoop()
      redrawRef.current = () => {}
      observer?.disconnect()
      intersectionObserver?.disconnect()
      document.removeEventListener('visibilitychange', onVisibilityChange)
      motionQuery?.removeEventListener('change', onMotionChange)
    }
  }, [glyphs, cellSize, mutationRate, interval, fadeBottom])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
      style={{ display: 'block', width: '100%', height: '100%' }}
    />
  )
}
