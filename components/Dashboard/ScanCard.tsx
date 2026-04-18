'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { CheckCircle, AlertCircle, HelpCircle, Trash2 } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'

interface ScanCardProps {
  scan: {
    _id: string
    imageUrl: string
    verdict: 'REAL' | 'FAKE' | 'UNCERTAIN'
    authenticityScore: number
    confidence: 'low' | 'medium' | 'high'
    processingMs: number
    createdAt: string
  }
  onDelete?: (id: string) => void
  onClick?: (scan: ScanCardProps['scan']) => void
}

/**
 * Individual scan result card for dashboard
 */
export function ScanCard({ scan, onDelete, onClick }: ScanCardProps) {
  const verdictConfig = {
    REAL: {
      color: 'from-green-500 to-emerald-600',
      bgColor: 'bg-green-50 dark:bg-green-950/30',
      icon: CheckCircle,
      label: 'Authentic',
    },
    FAKE: {
      color: 'from-red-500 to-rose-600',
      bgColor: 'bg-red-50 dark:bg-red-950/30',
      icon: AlertCircle,
      label: 'Deepfake',
    },
    UNCERTAIN: {
      color: 'from-amber-500 to-orange-600',
      bgColor: 'bg-amber-50 dark:bg-amber-950/30',
      icon: HelpCircle,
      label: 'Uncertain',
    },
  }

  const config = verdictConfig[scan.verdict]
  const Icon = config.icon

  return (
    <motion.div
      className={`rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group ${config.bgColor}`}
      whileHover={{ y: -4 }}
      onClick={() => onClick?.(scan)}
    >
      {/* Image container */}
      <div className="relative w-full h-48 bg-gray-200 dark:bg-gray-800 overflow-hidden">
        <Image
          src={scan.imageUrl}
          alt="Scan"
          fill
          className="object-cover group-hover:scale-105 transition-transform"
          unoptimized
        />

        {/* Verdict badge */}
        <div
          className={`absolute top-3 right-3 bg-gradient-to-br ${config.color} text-white rounded-lg px-3 py-1 flex items-center gap-1 shadow-lg`}
        >
          <Icon className="w-4 h-4" />
          <span className="text-xs font-bold">{config.label}</span>
        </div>

        {/* Score badge */}
        <div className="absolute top-3 left-3 bg-white dark:bg-gray-900 rounded-lg px-2 py-1 shadow-lg">
          <p className="text-xs font-bold text-gray-900 dark:text-white">
            {scan.authenticityScore}%
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        {/* Confidence indicator */}
        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-600 dark:text-gray-400 uppercase tracking-wide font-semibold">
            Confidence
          </span>
          <span
            className={`text-xs font-bold capitalize px-2 py-1 rounded ${
              scan.confidence === 'high'
                ? 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-200'
                : scan.confidence === 'medium'
                  ? 'bg-amber-100 dark:bg-amber-900 text-amber-700 dark:text-amber-200'
                  : 'bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-200'
            }`}
          >
            {scan.confidence}
          </span>
        </div>

        {/* Date and processing time */}
        <div className="text-xs text-gray-600 dark:text-gray-400 space-y-1">
          <p>
            Scanned {formatDistanceToNow(new Date(scan.createdAt), { addSuffix: true })}
          </p>
          <p>Processing time: {scan.processingMs}ms</p>
        </div>

        {/* Action buttons */}
        <div className="flex gap-2 pt-2">
          <button
            className="flex-1 py-2 px-3 rounded-lg bg-blue-500 hover:bg-blue-600 text-white text-xs font-semibold transition-colors"
            onClick={(e) => {
              e.stopPropagation()
              onClick?.(scan)
            }}
          >
            View Details
          </button>

          {onDelete && (
            <button
              className="py-2 px-3 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-600 dark:text-red-400 text-xs font-semibold transition-colors"
              onClick={(e) => {
                e.stopPropagation()
                onDelete(scan._id)
              }}
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </motion.div>
  )
}
