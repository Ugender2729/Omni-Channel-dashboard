import { useCallback, useEffect, useRef, useState } from 'react'
import { RingBuffer } from '../lib/ringBuffer'
import { nextStreamValue } from '../data/generators'
import type { DataPoint } from '../types'

const REALTIME_CAPACITY = 60
const TICK_MS = 1000

export function useDataStream(baseValue: number, paused: boolean) {
  const bufferRef = useRef(new RingBuffer<DataPoint>(REALTIME_CAPACITY))
  const [points, setPoints] = useState<DataPoint[]>([])
  const lastValueRef = useRef(baseValue)
  const pendingRef = useRef(false)
  const rafRef = useRef<number>(0)

  const flush = useCallback(() => {
    pendingRef.current = false
    setPoints(bufferRef.current.toArray())
  }, [])

  const push = useCallback(() => {
    const ts = Date.now()
    lastValueRef.current = nextStreamValue(lastValueRef.current, baseValue)
    bufferRef.current.push({ timestamp: ts, value: lastValueRef.current })

    if (!pendingRef.current) {
      pendingRef.current = true
      rafRef.current = requestAnimationFrame(flush)
    }
  }, [baseValue, flush])

  useEffect(() => {
    bufferRef.current.clear()
    lastValueRef.current = baseValue
    for (let i = REALTIME_CAPACITY; i > 0; i--) {
      const ts = Date.now() - i * TICK_MS
      lastValueRef.current = nextStreamValue(lastValueRef.current, baseValue)
      bufferRef.current.push({ timestamp: ts, value: lastValueRef.current })
    }
    setPoints(bufferRef.current.toArray())
  }, [baseValue])

  useEffect(() => {
    if (paused) return
    const id = setInterval(push, TICK_MS)
    return () => {
      clearInterval(id)
      cancelAnimationFrame(rafRef.current)
    }
  }, [paused, push])

  return points
}

export function useWallRotation(panelCount: number, intervalMs = 12000, enabled = false) {
  const [activePanel, setActivePanel] = useState(0)

  useEffect(() => {
    if (!enabled || panelCount <= 1) return
    const id = setInterval(() => {
      setActivePanel((p) => (p + 1) % panelCount)
    }, intervalMs)
    return () => clearInterval(id)
  }, [enabled, panelCount, intervalMs])

  return activePanel
}
