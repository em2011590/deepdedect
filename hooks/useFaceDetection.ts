import { useCallback, useRef, useEffect, useState } from 'react'

/**
 * Hook for accessing user's webcam
 */
export function useFaceDetection() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const [isActive, setIsActive] = useState(false)
  const [error, setError] = useState<string | null>(null)

  /**
   * Start webcam stream
   */
  const startWebcam = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 640 },
          height: { ideal: 480 },
          facingMode: 'user',
        },
        audio: false,
      })

      if (videoRef.current) {
        videoRef.current.srcObject = stream
        streamRef.current = stream
        setIsActive(true)
        setError(null)
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to access webcam'
      setError(message)
      setIsActive(false)
    }
  }, [])

  /**
   * Stop webcam stream
   */
  const stopWebcam = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop())
      streamRef.current = null
      setIsActive(false)
    }
  }, [])

  /**
   * Capture current frame as image
   */
  const captureFrame = useCallback((): HTMLCanvasElement | null => {
    if (!videoRef.current || !canvasRef.current) {
      return null
    }

    const ctx = canvasRef.current.getContext('2d')
    if (!ctx) return null

    canvasRef.current.width = videoRef.current.videoWidth
    canvasRef.current.height = videoRef.current.videoHeight

    ctx.drawImage(videoRef.current, 0, 0)
    return canvasRef.current
  }, [])

  /**
   * Cleanup on unmount
   */
  useEffect(() => {
    return () => {
      stopWebcam()
    }
  }, [stopWebcam])

  return {
    videoRef,
    canvasRef,
    isActive,
    error,
    startWebcam,
    stopWebcam,
    captureFrame,
  }
}
