'use client'

import { motion } from 'framer-motion'
import { ProcessingStage } from '@/types'
import { Brain, Zap, CheckCircle } from 'lucide-react'

interface AnalysisLoadingProps {
  progress: number
  stage: ProcessingStage
  message?: string
}

/**
 * Animated loading component for analysis process
 * Shows smooth progress and stage information
 */
export function AnalysisLoading({ progress, stage, message }: AnalysisLoadingProps) {
  const stageMessages: Record<ProcessingStage, string> = {
    idle: 'Ready to analyze...',
    uploading: 'Uploading image...',
    analyzing: 'Analyzing facial features...',
    'extracting-features': 'Extracting AI signatures...',
    'calculating-score': 'Calculating authenticity score...',
    complete: 'Analysis complete!',
  }

  const getStageIcon = () => {
    switch (stage) {
      case 'analyzing':
      case 'extracting-features':
        return <Brain className="w-6 h-6 text-purple-400" />
      case 'calculating-score':
        return <Zap className="w-6 h-6 text-cyan-400" />
      case 'complete':
        return <CheckCircle className="w-6 h-6 text-green-400" />
      default:
        return <Brain className="w-6 h-6 text-blue-400" />
    }
  }

  const containerVariants = {
    initial: { opacity: 0, scale: 0.95 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.95 },
    transition: { duration: 0.3 },
  }

  const progressBarVariants = {
    animate: (custom: number) => ({
      width: `${custom}%`,
      transition: {
        duration: 0.5,
        ease: 'easeInOut',
      },
    }),
  }

  const pulseVariants = {
    animate: { scale: [1, 1.05, 1], opacity: [0.5, 1, 0.5] },
    transition: { duration: 2, repeat: Infinity },
  }

  return (
    <motion.div
      className="w-full flex flex-col gap-6"
      initial="initial"
      animate="animate"
      exit="exit"
      variants={containerVariants}
    >
      {/* Stage indicator */}
      <div className="flex items-center gap-3">
        <motion.div variants={pulseVariants} animate="animate">
          {getStageIcon()}
        </motion.div>
        <div className="flex-1">
          <p className="text-sm font-semibold text-white">
            {message || stageMessages[stage]}
          </p>
          <p className="text-xs text-white/60 mt-1">{progress}% complete</p>
        </div>
      </div>

      {/* Progress bar with gradient */}
      <div className="w-full h-3 rounded-full bg-white/10 overflow-hidden backdrop-blur-sm border border-white/20">
        <motion.div
          className="h-full rounded-full bg-linear-to-r from-purple-500 via-pink-500 to-cyan-500"
          style={{ width: `${progress}%` }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
        />
      </div>

      {/* Animated dots */}
      {stage !== 'complete' && stage !== 'idle' && (
        <div className="flex items-center gap-2">
          {[0, 1, 2].map((index) => (
            <motion.div
              key={index}
              className="w-2 h-2 rounded-full bg-purple-400"
              animate={{
                scale: [1, 0.8, 1],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 1,
                delay: index * 0.2,
                repeat: Infinity,
              }}
            />
          ))}
          <span className="text-xs text-white/50 ml-2">Processing...</span>
        </div>
      )}
    </motion.div>
  )
}

/**
 * Skeleton loading component for result cards
 */
export function ResultSkeleton() {
  return (
    <motion.div
      className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm p-8 space-y-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Verdict skeleton */}
      <div className="space-y-3">
        <motion.div
          className="h-12 rounded-lg bg-linear-to-r from-slate-700 to-slate-600 shimmer"
          animate={{ opacity: [0.5, 0.7, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </div>

      {/* Factors skeleton */}
      <div className="space-y-3">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="h-16 rounded-lg bg-linear-to-r from-slate-700 to-slate-600"
            animate={{ opacity: [0.5, 0.7, 0.5] }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.1,
            }}
          />
        ))}
      </div>
    </motion.div>
  )
}

/**
 * Loading shimmer overlay for image preview
 */
export function ImagePreviewLoading() {
  return (
    <motion.div
      className="absolute inset-0 bg-linear-to-r from-transparent via-white/10 to-transparent shimmer"
      animate={{
        x: ['-100%', '100%'],
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
        ease: 'linear',
      }}
    />
  )
}
