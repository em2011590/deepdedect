'use client'

import { useState, useEffect, useMemo } from 'react'
import { motion } from 'framer-motion'
import { ScanCard } from './ScanCard'

interface Scan {
  _id: string
  imageUrl: string
  verdict: 'REAL' | 'FAKE' | 'UNCERTAIN'
  authenticityScore: number
  confidence: 'low' | 'medium' | 'high'
  processingMs: number
  createdAt: string
}

interface ScanHistoryListProps {
  scans: Scan[]
  loading?: boolean
  error?: string | null
  page?: number
  total?: number
  pages?: number
  onPageChange?: (page: number) => void
  onScanClick?: (scan: Scan) => void
  onDelete?: (id: string) => void
}

/**
 * Display scan history in a grid layout
 */
export function ScanHistoryList({
  scans,
  loading = false,
  error = null,
  page = 1,
  total = 0,
  pages = 1,
  onPageChange,
  onScanClick,
  onDelete,
}: ScanHistoryListProps) {
  const stats = useMemo(() => {
    if (scans.length === 0) {
      return {
        totalScans: 0,
        fakesDetected: 0,
        realConfirmed: 0,
        avgScore: 0,
      }
    }

    const totalScans = scans.length
    const fakesDetected = scans.filter((s) => s.verdict === 'FAKE').length
    const realConfirmed = scans.filter((s) => s.verdict === 'REAL').length
    const avgScore = scans.reduce((acc, s) => acc + s.authenticityScore, 0) / scans.length

    return {
      totalScans,
      fakesDetected,
      realConfirmed,
      avgScore: Math.round(avgScore * 100) / 100,
    }
  }, [scans])

  if (error) {
    return (
      <div className="rounded-lg border border-red-300 dark:border-red-700 bg-red-50 dark:bg-red-950/30 p-6 text-center">
        <p className="text-red-700 dark:text-red-200 font-semibold mb-2">Error loading scans</p>
        <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
      </div>
    )
  }

  return (
    <motion.div
      className="space-y-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {/* Statistics */}
      {stats.totalScans > 0 && (
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 text-white p-4">
            <p className="text-sm font-medium opacity-90">Total Scans</p>
            <p className="text-3xl font-bold">{stats.totalScans}</p>
          </div>

          <div className="rounded-lg bg-gradient-to-br from-red-500 to-rose-600 text-white p-4">
            <p className="text-sm font-medium opacity-90">Fakes Found</p>
            <p className="text-3xl font-bold">{stats.fakesDetected}</p>
          </div>

          <div className="rounded-lg bg-gradient-to-br from-green-500 to-emerald-600 text-white p-4">
            <p className="text-sm font-medium opacity-90">Real Confirmed</p>
            <p className="text-3xl font-bold">{stats.realConfirmed}</p>
          </div>

          <div className="rounded-lg bg-gradient-to-br from-purple-500 to-indigo-600 text-white p-4">
            <p className="text-sm font-medium opacity-90">Avg Score</p>
            <p className="text-3xl font-bold">{Math.round(stats.avgScore)}%</p>
          </div>
        </motion.div>
      )}

      {/* Scan list */}
      {scans.length === 0 && !loading ? (
        <div className="rounded-lg border border-gray-300 dark:border-gray-600 p-12 text-center">
          <p className="text-gray-600 dark:text-gray-400 text-lg font-semibold mb-2">
            No scans yet
          </p>
          <p className="text-gray-500 dark:text-gray-500 text-sm">
            Start by uploading an image to perform your first deepfake analysis
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {scans.map((scan, index) => (
              <motion.div
                key={scan._id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.06 }}
              >
                <ScanCard
                  scan={scan}
                  onClick={onScanClick}
                  onDelete={onDelete}
                />
              </motion.div>
            ))}
          </div>

          {/* Loading state */}
          {loading && (
            <div className="flex justify-center py-8">
              <div className="text-center">
                <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto" />
                <p className="text-gray-600 dark:text-gray-400 text-sm mt-2">Loading scans...</p>
              </div>
            </div>
          )}

          {/* Pagination */}
          {pages > 1 && (
            <div className="flex items-center justify-center gap-2 pt-4">
              <button
                onClick={() => onPageChange?.(Math.max(1, page - 1))}
                disabled={page === 1}
                className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-900 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </button>

              {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  onClick={() => onPageChange?.(p)}
                  className={`w-10 h-10 rounded-lg font-semibold transition-colors ${
                    page === p
                      ? 'bg-blue-600 text-white'
                      : 'border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-900'
                  }`}
                >
                  {p}
                </button>
              ))}

              <button
                onClick={() => onPageChange?.(Math.min(pages, page + 1))}
                disabled={page === pages}
                className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-900 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </motion.div>
  )
}
