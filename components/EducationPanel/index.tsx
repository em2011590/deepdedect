'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, AlertTriangle, Eye, Zap, BookOpen } from 'lucide-react'
import { useState } from 'react'

interface EducationItem {
  title: string
  description: string
  icon: React.ReactNode
}

/**
 * Educational panel about deepfakes and detection methods
 */
export function EducationPanel() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0)

  const educationalContent: EducationItem[] = [
    {
      title: 'What is a Deepfake?',
      description:
        'A deepfake is a synthetic media file (video or image) created using AI and deep learning techniques to manipulate or generate content that appears authentic. These can include face-swapping, expression transfer, or complete generation of fake faces.',
      icon: <AlertTriangle className="w-5 h-5" />,
    },
    {
      title: 'Detection Factors',
      description:
        'DeepScan analyzes five key factors: (1) Facial landmark geometry - ensuring facial structure is consistent, (2) Texture frequency - detecting unnaturally smooth skin, (3) Eye blink patterns - analyzing temporal consistency, (4) Color and lighting - checking for consistent illumination, and (5) Compression artifacts - identifying unusual compression patterns.',
      icon: <Eye className="w-5 h-5" />,
    },
    {
      title: 'Confidence Levels',
      description:
        'Results can vary in confidence. High confidence means the analysis strongly supports the verdict. Medium and low confidence indicate the image exhibits mixed characteristics. When confidence is low, we mark the result as UNCERTAIN to ensure accuracy.',
      icon: <Zap className="w-5 h-5" />,
    },
    {
      title: 'Limitations',
      description:
        'Like all AI models, DeepScan has limitations. It works best with human faces in good lighting and resolution. Highly compressed images, unusual angles, or artistic modifications may produce less reliable results. Always consider context and use this as one tool among others.',
      icon: <BookOpen className="w-5 h-5" />,
    },
  ]

  return (
    <motion.div
      className="rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-950 p-6 space-y-3"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <h2 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2 mb-4">
        <BookOpen className="w-5 h-5" />
        Learn About Deepfake Detection
      </h2>

      <div className="space-y-2">
        {educationalContent.map((item, index) => (
          <motion.div
            key={index}
            className="rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden bg-white dark:bg-gray-900"
            layout
          >
            <button
              onClick={() =>
                setExpandedIndex(expandedIndex === index ? null : index)
              }
              className="w-full flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
            >
              <div className="flex items-center gap-3 text-left">
                <div className="text-blue-600 dark:text-blue-400">
                  {item.icon}
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white">
                  {item.title}
                </h3>
              </div>
              <motion.div
                animate={{
                  rotate: expandedIndex === index ? 180 : 0,
                }}
                transition={{ duration: 0.2 }}
              >
                <ChevronDown className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              </motion.div>
            </button>

            <AnimatePresence>
              {expandedIndex === index && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className="border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50"
                >
                  <p className="p-4 text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>

      <div className="pt-4 border-t border-gray-200 dark:border-gray-700 mt-4">
        <p className="text-xs text-gray-600 dark:text-gray-400">
          💡 <strong>Tip:</strong> Always verify results with other tools and context. No detector is 100% accurate.
        </p>
      </div>
    </motion.div>
  )
}
