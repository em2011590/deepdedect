'use client'

import { useSession, signOut } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { useScanHistory } from '@/hooks/useScanHistory'
import { ScanHistoryList } from '@/components/Dashboard/ScanHistoryList'
import { motion } from 'framer-motion'
import Link from 'next/link'
import toast from 'react-hot-toast'

/**
 * Dashboard page showing scan history
 */
export default function DashboardPage() {
  const { status } = useSession()
  const router = useRouter()
  const { scans, loading, error, page, total, pages, goToPage, fetchScans, removeScan } = useScanHistory()
  const [selectedScan, setSelectedScan] = useState<{
    _id: string
    imageUrl: string
    verdict: 'REAL' | 'FAKE' | 'UNCERTAIN'
    authenticityScore: number
    confidence: 'low' | 'medium' | 'high'
    processingMs: number
    createdAt: string
  } | null>(null)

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
   * Handle delete scan
   */
  const handleDeleteScan = async (_id: string) => {
    if (!window.confirm('Are you sure you want to delete this scan?')) {
      return
    }

    try {
      toast.loading('Deleting...', { id: 'delete' })

      // In a production app, you would call a delete API endpoint
      const response = await fetch(`/api/scans/${_id}`, {
        method: 'DELETE',
      })

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Failed to delete scan')
      }

      toast.dismiss('delete')
      toast.success('Scan deleted', { id: 'delete' })
      removeScan(_id)
    } catch {
      toast.error('Failed to delete scan', { id: 'delete' })
    }
  }

  return (
    <div className="flex-1 flex flex-col bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-950 sticky top-16 md:top-20 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Scan History</h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              View all your deepfake analysis results
            </p>
          </motion.div>

          <div className="flex items-center gap-4">
            <Link
              href="/scan"
              className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-900 font-medium transition-colors"
            >
              New Scan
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
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <ScanHistoryList
            scans={scans}
            loading={loading}
            error={error}
            page={page}
            total={total}
            pages={pages}
            onPageChange={goToPage}
            onScanClick={setSelectedScan}
            onDelete={handleDeleteScan}
          />
        </motion.div>

        {/* Selected scan modal */}
        {selectedScan && (
          <motion.div
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => setSelectedScan(null)}
          >
            <motion.div
              className="bg-white dark:bg-gray-950 rounded-lg max-w-2xl w-full max-h-96 overflow-y-auto p-6"
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="space-y-4">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Scan Details
                </h2>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Verdict</p>
                    <p className="text-lg font-bold text-gray-900 dark:text-white">
                      {selectedScan.verdict}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Authenticity Score
                    </p>
                    <p className="text-lg font-bold text-gray-900 dark:text-white">
                      {selectedScan.authenticityScore}%
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Confidence</p>
                    <p className="text-lg font-bold text-gray-900 dark:text-white capitalize">
                      {selectedScan.confidence}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Processing Time</p>
                    <p className="text-lg font-bold text-gray-900 dark:text-white">
                      {selectedScan.processingMs}ms
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedScan(null)}
                  className="w-full px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  )
}
