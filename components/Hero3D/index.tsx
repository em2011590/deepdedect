'use client'

import { useRef } from 'react'
import { motion } from 'framer-motion'

export function Hero3D() {
  const containerRef = useRef<HTMLDivElement>(null)

  return (
    <motion.div
      ref={containerRef}
      className="relative w-full h-96 rounded-lg border border-blue-300/30 overflow-hidden bg-gradient-to-br from-gray-900 to-blue-900"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <motion.div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
      >
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white drop-shadow-lg mb-2">
            DeepScan
          </h1>
          <p className="text-blue-200 drop-shadow-md">
            AI-Powered Deepfake Detection
          </p>
        </div>
      </motion.div>

      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-t from-blue-900/50 via-transparent to-transparent" />
      </div>
    </motion.div>
  )
}
