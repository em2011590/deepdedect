'use client'

import { ScanResult } from '@/types'
import { motion } from 'framer-motion'
import { AlertCircle, CheckCircle, HelpCircle, Zap } from 'lucide-react'
import { useMemo } from 'react'
import { ANIMATION_PRESETS } from '@/lib/animations'

interface ResultCardProps {
  result: ScanResult
  isLoading?: boolean
}

/**
 * Component to display scan result with verdict and detailed factors
 */
export function ResultCard({ result, isLoading = false }: ResultCardProps) {
  // Determine result category and styling
  const resultStyle = useMemo(() => {
    if (result.verdict === 'REAL') {
      return {
        color: 'from-green-500 to-emerald-600',
        bgColor: 'bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-900/30',
        borderColor: 'border-green-300 dark:border-green-700',
        glowColor: 'shadow-green-500/50',
        icon: CheckCircle,
        label: 'Authentic',
        description: 'This image appears to be genuine with high confidence',
      }
    } else if (result.verdict === 'FAKE') {
      return {
        color: 'from-red-500 to-rose-600',
        bgColor: 'bg-gradient-to-br from-red-50 to-rose-50 dark:from-red-950/30 dark:to-rose-900/30',
        borderColor: 'border-red-300 dark:border-red-700',
        glowColor: 'shadow-red-500/50',
        icon: AlertCircle,
        label: 'Deepfake Detected',
        description: 'This image shows signs of synthetic generation',
      }
    } else {
      return {
        color: 'from-amber-500 to-orange-600',
        bgColor: 'bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950/30 dark:to-orange-900/30',
        borderColor: 'border-amber-300 dark:border-amber-700',
        glowColor: 'shadow-amber-500/50',
        icon: HelpCircle,
        label: 'Uncertain',
        description: 'Additional analysis may be needed',
      }
    }
  }, [result.verdict])

  const Icon = resultStyle.icon

  return (
    <motion.div
      className={`relative rounded-2xl border-2 ${resultStyle.borderColor} ${resultStyle.bgColor} p-8 space-y-8 backdrop-blur-sm overflow-hidden shadow-2xl ${resultStyle.glowColor}`}
      initial={{ opacity: 0, scale: 0.95, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      {/* Animated gradient background */}
      <motion.div
        className={`absolute inset-0 bg-gradient-to-br ${resultStyle.color} opacity-0`}
        animate={{ opacity: [0, 0.05, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
      />

      {/* Header with verdict */}
      <motion.div
        className="relative z-10 flex items-center gap-4"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2, duration: 0.4 }}
      >
        <motion.div
          className={`bg-gradient-to-br ${resultStyle.color} p-3 rounded-xl shadow-lg`}
          whileHover={{ scale: 1.1, rotate: 5 }}
          animate={{ rotate: [0, -5, 5, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          <Icon className="w-8 h-8 text-white" />
        </motion.div>
        <div>
          <motion.h2 
            className="text-3xl font-black text-gray-900 dark:text-white"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            {resultStyle.label}
          </motion.h2>
          <motion.p 
            className="text-sm text-gray-600 dark:text-gray-400 mt-1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            {resultStyle.description}
          </motion.p>
        </div>
      </motion.div>

      {/* Main score display with enhanced styling */}
      <motion.div
        className="relative z-10 flex items-center justify-between bg-gradient-to-r from-white/70 to-white/50 dark:from-gray-800/70 dark:to-gray-800/50 rounded-xl p-6 border border-white/50 dark:border-gray-700/50 backdrop-blur-md"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.4 }}
      >
        <span className="text-gray-700 dark:text-gray-300 font-semibold text-lg">Authenticity Score</span>
        <div className="text-right">
          <motion.div 
            className={`text-5xl font-black bg-gradient-to-r ${resultStyle.color} bg-clip-text text-transparent`}
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5, duration: 0.4, type: 'spring' }}
          >
            {result.authenticityScore}%
          </motion.div>
          <motion.div 
            className={`text-sm font-bold capitalize mt-1 ${
              result.verdict === 'REAL' ? 'text-green-600 dark:text-green-400' :
              result.verdict === 'FAKE' ? 'text-red-600 dark:text-red-400' :
              'text-amber-600 dark:text-amber-400'
            }`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            {result.confidence} confidence
          </motion.div>
        </div>
      </motion.div>

      {/* Confidence ring */}
      <motion.div
        className="relative z-10 flex items-center justify-center"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4, duration: 0.5 }}
      >
        <svg className="w-40 h-40 transform -rotate-90 drop-shadow-lg" viewBox="0 0 120 120">
          {/* Background circle */}
          <circle cx="60" cy="60" r="54" fill="none" stroke="currentColor" strokeWidth="3" className="text-gray-300 dark:text-gray-600" opacity="0.3" />
          {/* Progress circle */}
          <motion.circle
            cx="60"
            cy="60"
            r="54"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeDasharray={`${(result.authenticityScore / 100) * (54 * 2 * Math.PI)} ${54 * 2 * Math.PI}`}
            className={
              result.verdict === 'REAL' ? 'text-green-500' :
              result.verdict === 'FAKE' ? 'text-red-500' :
              'text-amber-500'
            }
            initial={{ strokeDashoffset: 54 * 2 * Math.PI, opacity: 0 }}
            animate={{ strokeDashoffset: 0, opacity: 1 }}
            transition={{ duration: 1.5, ease: 'easeInOut', delay: 0.5 }}
            strokeLinecap="round"
            filter="drop-shadow(0 0 8px currentColor)"
          />
          {/* Center text */}
          <motion.text 
            x="60" 
            y="70" 
            textAnchor="middle" 
            className="fill-gray-900 dark:fill-white font-black" 
            fontSize="24"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
          >
            {result.authenticityScore}%
          </motion.text>
        </svg>
      </motion.div>

      {/* Factor breakdown */}
      <motion.div
        className="relative z-10 space-y-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.4 }}
      >
        <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-widest flex items-center gap-2">
          <Zap className="w-4 h-4" />
          Analysis Factors
        </h3>

        <motion.div 
          className="grid gap-3 bg-white/30 dark:bg-gray-800/30 rounded-xl p-4 backdrop-blur-sm border border-white/20 dark:border-gray-700/20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          {Object.entries(result.factors).map(([key, value], index) => (
            <motion.div 
              key={key} 
              className="flex items-center justify-between"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 + index * 0.1 }}
            >
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300 capitalize">
                {key.replace(/([A-Z])/g, ' $1').trim()}
              </span>
              <div className="flex items-center gap-3 flex-1 ml-4">
                <div className="flex-1 bg-gray-300 dark:bg-gray-600 rounded-full h-2 max-w-xs overflow-hidden border border-gray-400/50 dark:border-gray-500/50">
                  <motion.div
                    className={`h-full rounded-full bg-gradient-to-r ${
                      value > 70 ? 'from-green-400 to-emerald-500 shadow-lg shadow-green-500/50' :
                      value > 40 ? 'from-amber-400 to-orange-500 shadow-lg shadow-amber-500/50' :
                      'from-red-400 to-rose-500 shadow-lg shadow-red-500/50'
                    }`}
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: `${value}%`, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.8 + index * 0.1, ease: 'easeInOut' }}
                  />
                </div>
                <motion.span 
                  className="text-sm font-bold text-gray-900 dark:text-white min-w-[50px] text-right"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.6 + index * 0.1 }}
                >
                  {value > 70 ? '✓' : value > 40 ? '—' : '✗'} {value.toFixed(0)}%
                </motion.span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Processing time */}
      <motion.div
        className="relative z-10 pt-4 border-t border-gray-300 dark:border-gray-600 flex justify-center items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <Zap className="w-4 h-4 text-blue-500" />
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Analyzed in <span className="font-bold text-gray-900 dark:text-white">{result.processingMs}ms</span>
        </p>
      </motion.div>

      {/* Loading overlay */}
      {isLoading && (
        <motion.div
          className="absolute inset-0 bg-gradient-to-b from-white/50 to-white/30 dark:from-gray-950/50 dark:to-gray-950/30 rounded-2xl flex items-center justify-center backdrop-blur-md z-20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="text-center space-y-3"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <motion.div
              className="w-12 h-12 border-4 border-blue-500/30 border-t-blue-500 rounded-full mx-auto"
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            />
            <p className="text-sm font-semibold text-gray-900 dark:text-white">Analyzing...</p>
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  )
}
