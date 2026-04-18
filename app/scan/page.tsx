'use client'

import { useSession, signOut } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect, useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { CloudinaryUploader } from '@/components/Scanner/CloudinaryUploader'
import { ResultCard } from '@/components/ResultCard'
import { FeatureMap } from '@/components/FeatureMap'
import { EducationPanel } from '@/components/EducationPanel'
import { useDeepfakeScore } from '@/hooks/useDeepfakeScore'
import { FeatureExtractor } from '@/lib/featureExtractor'
import { ScanResult, CloudinaryUploadResponse } from '@/types'
import toast from 'react-hot-toast'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

/**
 * Main scan/detection page
 */
export default function ScanPage() {
  const { status } = useSession()
  const router = useRouter()
  const [uploadedImageUrl, setUploadedImageUrl] = useState<string | null>(null)
  const [cloudinaryId, setCloudinaryId] = useState<string | null>(null)
  const [landmarks, setLandmarks] = useState<number[][] | undefined>()
  const { result, isProcessing, analyze, reset } = useDeepfakeScore()
  const imageRef = useRef<HTMLImageElement>(null)

  // Redirect if not authenticated
  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/login')
    }
  }, [status, router])

  if (status === 'loading') {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-gray-600 dark:text-gray-400 mt-4">Loading...</p>
        </div>
      </div>
    )
  }

  if (status === 'unauthenticated') {
    return null
  }

  /**
   * Handle successful upload
   */
  const handleUploadSuccess = async (response: CloudinaryUploadResponse) => {
    setUploadedImageUrl(response.url)
    setCloudinaryId(response.publicId)
    reset()

    // Load image and extract landmarks
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = async () => {
      try {
        imageRef.current = img
        const points = await FeatureExtractor.extractLandmarkPoints(img)
        setLandmarks(points)
      } catch (err) {
        console.error('Failed to extract landmarks:', err)
      }
    }
    img.src = response.url
  }

  /**
   * Handle upload error
   */
  const handleUploadError = (error: string) => {
    toast.error(error)
  }

  /**
   * Handle upload start
   */
  const handleUploadStart = () => {
    toast.loading('Uploading image...', { id: 'upload' })
  }

  /**
   * Run analysis on uploaded image
   */
  const runAnalysis = async () => {
    if (!imageRef.current) {
      toast.error('Please upload an image first')
      return
    }

    try {
      toast.loading('Analyzing image...', { id: 'analysis' })
      const result = await analyze(imageRef.current)

      toast.dismiss('analysis')

      // Save scan to database
      const response = await fetch('/api/scans', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageUrl: uploadedImageUrl,
          cloudinaryId: cloudinaryId,
          verdict: result.verdict,
          authenticityScore: result.authenticityScore,
          confidence: result.confidence,
          factors: result.factors,
          processingMs: result.processingMs,
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to save scan')
      }

      toast.success('Analysis complete!', { id: 'analysis' })
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Analysis failed', {
        id: 'analysis',
      })
    }
  }

  /**
   * Clear and reset
   */
  const handleClear = () => {
    setUploadedImageUrl(null)
    setCloudinaryId(null)
    setLandmarks(undefined)
    imageRef.current = null
    reset()
  }

  return (
    <div className="flex-1 flex flex-col">
      <div className="border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-950 sticky top-16 md:top-20 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">DeepScan</h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">AI-Powered Deepfake Detection</p>
          </motion.div>

          <div className="flex items-center gap-4">
            <Link
              href="/history"
              className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-900 font-medium transition-colors"
            >
              History
            </Link>
            <button
              onClick={() => signOut({ callbackUrl: '/auth/login' })}
              className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white font-medium transition-colors"
            >
              Sign Out
            </button>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 max-w-7xl mx-auto w-full px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left column - Upload & Analysis */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Upload Image
              </h2>
              <CloudinaryUploader
                onUploadSuccess={handleUploadSuccess}
                onUploadStart={handleUploadStart}
                onUploadError={handleUploadError}
              />
            </div>

            {uploadedImageUrl && (
              <div className="space-y-4">
                <button
                  onClick={runAnalysis}
                  disabled={isProcessing}
                  className="w-full px-6 py-3 rounded-lg bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {isProcessing ? 'Analyzing...' : 'Analyze Image'}
                </button>

                <button
                  onClick={handleClear}
                  disabled={isProcessing}
                  className="w-full px-6 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-900 font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Clear
                </button>
              </div>
            )}

            {/* Education panel */}
            <EducationPanel />
          </motion.div>

          {/* Right column - Results */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            {result && (
              <>
                <ResultCard result={result} isLoading={isProcessing} />
                <FeatureMap
                  imageUrl={uploadedImageUrl || undefined}
                  landmarkPoints={landmarks}
                  isLoading={isProcessing}
                />
              </>
            )}

            {!result && !isProcessing && uploadedImageUrl && (
              <div className="rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-600 p-8 text-center">
                <p className="text-gray-600 dark:text-gray-400">
                  Click &quot;Analyze Image&quot; to run detection
                </p>
              </div>
            )}

            {!uploadedImageUrl && (
              <div className="rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-600 p-8 text-center">
                <p className="text-gray-600 dark:text-gray-400">
                  Upload an image to get started
                </p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  )
}
