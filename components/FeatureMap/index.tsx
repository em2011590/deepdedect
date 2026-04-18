'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import { motion } from 'framer-motion'

interface FeatureMapProps {
  imageUrl?: string
  landmarkPoints?: number[][]
  isLoading?: boolean
}

/**
 * Component to visualize facial landmarks and features
 */
export function FeatureMap({ imageUrl, landmarkPoints, isLoading = false }: FeatureMapProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isDrawing, setIsDrawing] = useState(false)

  /**
   * Draw facial landmarks on canvas context
   */
  const drawLandmarks = useCallback(
    (
      ctx: CanvasRenderingContext2D,
      points: number[][],
      width: number,
      height: number
    ) => {
      // Draw points
      points.forEach((point) => {
        const x = point[0] * width
        const y = point[1] * height
        const confidence = point[2] || 0.5

        // Draw point
        ctx.fillStyle = `rgba(59, 130, 246, ${confidence})`
        ctx.beginPath()
        ctx.arc(x, y, 2 + confidence * 2, 0, Math.PI * 2)
        ctx.fill()

        // Draw outline
        ctx.strokeStyle = `rgba(59, 130, 246, ${confidence * 0.7})`
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.arc(x, y, 3 + confidence * 2, 0, Math.PI * 2)
        ctx.stroke()
      })

      // Draw face mesh connections (simplified)
      const connections = [
        // Left face contour
        [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10],
        // Right face contour
        [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16], [16, 0],
        // Left eye
        [33, 133], [159, 145], [145, 159],
        // Right eye
        [362, 263], [386, 374], [374, 386],
      ]

      ctx.strokeStyle = 'rgba(59, 130, 246, 0.3)'
      ctx.lineWidth = 1

      connections.forEach((conn) => {
        if (conn[0] < points.length && conn[1] < points.length) {
          const p0 = points[conn[0]]
          const p1 = points[conn[1]]
          if (p0 && p1) {
            ctx.beginPath()
            ctx.moveTo(p0[0] * width, p0[1] * height)
            ctx.lineTo(p1[0] * width, p1[1] * height)
            ctx.stroke()
          }
        }
      })
    },
    []
  )

  /**
   * Draw landmarks on canvas
   */
  useEffect(() => {
    if (!canvasRef.current || !imageUrl || !landmarkPoints) {
      return
    }

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => {
      canvas.width = img.width
      canvas.height = img.height

      // Draw image
      ctx.drawImage(img, 0, 0)

      // Set canvas display size
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect()
        const scale = Math.min(rect.width / img.width, 300 / img.height)
        canvas.style.maxWidth = `${img.width * scale}px`
        canvas.style.maxHeight = `${img.height * scale}px`
      }

      setIsDrawing(true)

      // Draw landmarks
      drawLandmarks(ctx, landmarkPoints, img.width, img.height)
      setIsDrawing(false)
    }
    img.src = imageUrl
  }, [imageUrl, landmarkPoints, drawLandmarks])

  return (
    <motion.div
      ref={containerRef}
      className="rounded-lg border-2 border-blue-300/30 dark:border-blue-700/30 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/20 dark:to-indigo-950/20 p-4 overflow-hidden"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3 uppercase tracking-wide">
        Facial Landmarks
      </h3>

      <div className="flex justify-center bg-black rounded-lg p-2 relative min-h-[200px]">
        <canvas
          ref={canvasRef}
          className={`max-w-full max-h-72 rounded ${isDrawing ? 'animate-pulse' : ''}`}
        />

        {!imageUrl && (
          <div className="flex items-center justify-center text-gray-400 text-sm">
            Waiting for image...
          </div>
        )}

        {isLoading && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center rounded">
            <div className="text-white text-center">
              <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto" />
            </div>
          </div>
        )}
      </div>

      <p className="text-xs text-gray-600 dark:text-gray-400 mt-3">
        Blue dots represent detected facial landmarks. Size and opacity indicate confidence level.
      </p>
    </motion.div>
  )
}
