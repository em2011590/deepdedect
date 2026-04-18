'use client'

import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { RegisterForm } from '@/components/Auth/RegisterForm'
import { motion } from 'framer-motion'

/**
 * Registration page with animated 3D background
 */
export default function RegisterPage() {
  const { data: session } = useSession()
  const router = useRouter()

  // Redirect if already logged in
  useEffect(() => {
    if (session) {
      router.push('/scan')
    }
  }, [session, router])

  // Animated background elements
  const floatingVariants = {
    float1: {
      y: [0, -20, 0],
      rotate: [0, 180, 360],
      transition: { duration: 6, repeat: Infinity },
    },
    float2: {
      y: [0, 20, 0],
      rotate: [360, 180, 0],
      transition: { duration: 8, repeat: Infinity, delay: 1 },
    },
    float3: {
      y: [0, -15, 0],
      rotate: [0, 180, 360],
      transition: { duration: 7, repeat: Infinity, delay: 2 },
    },
  }

  return (
    <div className="relative min-h-screen flex items-center justify-center px-4 py-12 overflow-hidden">
      {/* Animated gradient background */}
      <div className="fixed inset-0 -z-50 bg-gradient-to-br from-slate-950 via-purple-950 to-slate-900">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]" />
      </div>

      {/* Floating animated elements */}
      <motion.div
        variants={floatingVariants}
        animate="float1"
        className="absolute top-20 left-10 w-40 h-40 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full blur-3xl"
      />
      <motion.div
        variants={floatingVariants}
        animate="float2"
        className="absolute bottom-20 right-10 w-52 h-52 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-full blur-3xl"
      />
      <motion.div
        variants={floatingVariants}
        animate="float3"
        className="absolute top-40 right-20 w-48 h-48 bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 rounded-full blur-3xl"
      />

      {/* Grid lines effect */}
      <div className="fixed inset-0 -z-40" />

      {/* Form container */}
      <motion.div
        className="w-full max-w-md relative z-10"
        initial={{ opacity: 0, y: 50, rotateX: -20 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 0.8 }}
        style={{ perspective: '1000px' }}
      >
        <RegisterForm />
      </motion.div>
    </div>
  )
}
