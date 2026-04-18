import { useCallback, useRef, useState } from 'react'
import { ScanResult, ProcessingStage } from '@/types'
import { getDetector } from '@/lib/deepfakeDetector'

interface UseDeepfakeScoreState {
  result: ScanResult | null
  isProcessing: boolean
  error: string | null
  stage: ProcessingStage
  progress: number
}

/**
 * Hook for running deepfake detection on images
 */
export function useDeepfakeScore() {
  const detectorRef = useRef<ReturnType<typeof getDetector> | null>(null)
  const [state, setState] = useState<UseDeepfakeScoreState>({
    result: null,
    isProcessing: false,
    error: null,
    stage: 'idle',
    progress: 0,
  })

  /**
   * Run deepfake detection on image
   */
  const analyze = useCallback(
    async (imageElement: HTMLImageElement | HTMLCanvasElement) => {
      setState((prev) => ({
        ...prev,
        isProcessing: true,
        error: null,
        stage: 'analyzing' as ProcessingStage,
        progress: 10,
      }))

      try {
        // Get detector instance (lazy initialization)
        if (!detectorRef.current) {
          detectorRef.current = getDetector()
        }

        // Initialize detector
        setState((prev) => ({
          ...prev,
          stage: 'analyzing' as ProcessingStage,
          progress: 20,
        }))

        await detectorRef.current.initialize()

        // Run detection
        setState((prev) => ({
          ...prev,
          stage: 'calculating-score' as ProcessingStage,
          progress: 50,
        }))

        const result = await detectorRef.current.detectDeepfake(imageElement)

        setState((prev) => ({
          ...prev,
          result,
          isProcessing: false,
          stage: 'complete' as ProcessingStage,
          progress: 100,
          error: null,
        }))

        return result
      } catch (error) {
        const message = error instanceof Error ? error.message : 'Detection failed'

        setState((prev) => ({
          ...prev,
          isProcessing: false,
          error: message,
          stage: 'idle' as ProcessingStage,
          progress: 0,
        }))

        throw error
      }
    },
    []
  )

  /**
   * Reset state
   */
  const reset = useCallback(() => {
    setState({
      result: null,
      isProcessing: false,
      error: null,
      stage: 'idle',
      progress: 0,
    })
  }, [])

  return {
    ...state,
    analyze,
    reset,
  }
}
