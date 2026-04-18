'use client'

import { FormEvent, useState, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import toast from 'react-hot-toast'
import { motion } from 'framer-motion'

interface PasswordStrength {
  score: number
  level: 'weak' | 'fair' | 'good' | 'strong'
  requirements: {
    length: boolean
    uppercase: boolean
    lowercase: boolean
    number: boolean
    special: boolean
  }
}

/**
 * Register form component
 * Creates new user account with password strength indicator
 */
export function RegisterForm() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  })

  /**
   * Calculate password strength
   */
  const passwordStrength = useMemo((): PasswordStrength => {
    const password = formData.password
    const requirements = {
      length: password.length >= 8,
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      number: /\d/.test(password),
      special: /[!@#$%^&*(),.?":{}|<>]/.test(password),
    }

    const score = Object.values(requirements).filter(Boolean).length
    let level: 'weak' | 'fair' | 'good' | 'strong' = 'weak'
    if (score >= 4) level = 'strong'
    else if (score >= 3) level = 'good'
    else if (score >= 2) level = 'fair'

    return { score, level, requirements }
  }, [formData.password])

  /**
   * Handle form submission
   */
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    // Validate passwords match
    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match')
      return
    }

    // Validate password strength
    if (passwordStrength.score < 1) {
      toast.error('Password is too weak. Please use a stronger password.')
      return
    }

    setIsLoading(true)

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Registration failed')
      }

      toast.success('Account created successfully! Redirecting to login...')
      setTimeout(() => router.push('/auth/login'), 1500)
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Registration failed')
    } finally {
      setIsLoading(false)
    }
  }

  const strengthColor = {
    weak: 'bg-red-500',
    fair: 'bg-yellow-500',
    good: 'bg-blue-500',
    strong: 'bg-green-500',
  }

  return (
    <motion.div
      className="w-full max-w-md mx-auto p-8 rounded-2xl backdrop-blur-xl bg-gradient-to-br from-slate-900/80 via-purple-900/80 to-slate-900/80 border border-purple-500/30 shadow-2xl"
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      whileHover={{ boxShadow: '0 20px 60px rgba(168, 85, 247, 0.4)' }}
    >
      {/* Animated gradient border */}
      <motion.div
        className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-600 opacity-0 blur-lg -z-10"
        animate={{ opacity: [0.1, 0.3, 0.1] }}
        transition={{ duration: 3, repeat: Infinity }}
      />

      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent mb-2">Create Account</h1>
        <p className="text-purple-200/80 mb-8">Join DeepScan to detect deepfakes</p>
      </motion.div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <label htmlFor="name" className="block text-sm font-semibold text-purple-200 mb-2">
            Full Name
          </label>
          <motion.input
            id="name"
            type="text"
            required
            disabled={isLoading}
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-4 py-3 rounded-lg border border-purple-500/30 bg-slate-950/50 backdrop-blur-sm text-white placeholder-purple-300/50 focus:ring-2 focus:ring-purple-500 focus:border-transparent disabled:opacity-50 transition-all focus:bg-slate-950/80"
            placeholder="John Doe"
            whileFocus={{ scale: 1.02 }}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <label htmlFor="email" className="block text-sm font-semibold text-purple-200 mb-2">
            Email Address
          </label>
          <motion.input
            id="email"
            type="email"
            required
            disabled={isLoading}
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full px-4 py-3 rounded-lg border border-purple-500/30 bg-slate-950/50 backdrop-blur-sm text-white placeholder-purple-300/50 focus:ring-2 focus:ring-purple-500 focus:border-transparent disabled:opacity-50 transition-all focus:bg-slate-950/80"
            placeholder="you@example.com"
            whileFocus={{ scale: 1.02 }}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <label htmlFor="password" className="block text-sm font-semibold text-purple-200 mb-2">
            Password
          </label>
          <motion.input
            id="password"
            type="password"
            required
            disabled={isLoading}
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            className="w-full px-4 py-3 rounded-lg border border-purple-500/30 bg-slate-950/50 backdrop-blur-sm text-white placeholder-purple-300/50 focus:ring-2 focus:ring-purple-500 focus:border-transparent disabled:opacity-50 transition-all focus:bg-slate-950/80"
            placeholder="••••••••"
            whileFocus={{ scale: 1.02 }}
          />

          {formData.password && (
            <motion.div
              className="mt-3"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-semibold text-purple-300">Strength</span>
                <span className={`text-xs font-bold capitalize ${
                  passwordStrength.level === 'weak' ? 'text-red-400' :
                  passwordStrength.level === 'fair' ? 'text-yellow-400' :
                  passwordStrength.level === 'good' ? 'text-blue-400' :
                  'text-emerald-400'
                }`}>
                  {passwordStrength.level}
                </span>
              </div>
              <div className="w-full bg-slate-800/50 rounded-full h-2 overflow-hidden">
                <motion.div
                  className={`h-2 rounded-full ${
                    passwordStrength.level === 'weak' ? 'bg-gradient-to-r from-red-500 to-red-400' :
                    passwordStrength.level === 'fair' ? 'bg-gradient-to-r from-yellow-500 to-yellow-400' :
                    passwordStrength.level === 'good' ? 'bg-gradient-to-r from-blue-500 to-blue-400' :
                    'bg-gradient-to-r from-emerald-500 to-emerald-400'
                  }`}
                  initial={{ width: 0 }}
                  animate={{ width: `${(passwordStrength.score / 5) * 100}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>

              <div className="mt-3 space-y-1">
                {Object.entries(passwordStrength.requirements).map(([req, met]) => (
                  <motion.div
                    key={req}
                    className="flex items-center text-xs text-purple-300/70"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                  >
                    <span className={`w-4 h-4 rounded-full mr-2 flex items-center justify-center text-white text-[10px] ${
                      met ? 'bg-emerald-500 shadow-lg shadow-emerald-500/50' : 'bg-slate-700'
                    }`}>
                      {met ? '✓' : '○'}
                    </span>
                    {req === 'length' && 'At least 8 characters'}
                    {req === 'uppercase' && 'One uppercase letter'}
                    {req === 'lowercase' && 'One lowercase letter'}
                    {req === 'number' && 'One number'}
                    {req === 'special' && 'One special character'}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <label htmlFor="confirmPassword" className="block text-sm font-semibold text-purple-200 mb-2">
            Confirm Password
          </label>
          <motion.input
            id="confirmPassword"
            type="password"
            required
            disabled={isLoading}
            value={formData.confirmPassword}
            onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
            className="w-full px-4 py-3 rounded-lg border border-purple-500/30 bg-slate-950/50 backdrop-blur-sm text-white placeholder-purple-300/50 focus:ring-2 focus:ring-purple-500 focus:border-transparent disabled:opacity-50 transition-all focus:bg-slate-950/80"
            placeholder="••••••••"
            whileFocus={{ scale: 1.02 }}
          />
          {formData.confirmPassword && formData.password !== formData.confirmPassword && (
            <motion.p
              className="text-xs text-pink-400 mt-1 font-semibold"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              ✗ Passwords do not match
            </motion.p>
          )}
        </motion.div>

        <motion.button
          type="submit"
          disabled={isLoading || passwordStrength.score < 1}
          className="w-full py-3 px-4 rounded-lg bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 text-white font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-purple-500/50"
          whileHover={{ scale: 1.02, boxShadow: '0 10px 30px rgba(168, 85, 247, 0.8)' }}
          whileTap={{ scale: 0.98 }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.5 }}
        >
          {isLoading ? 'Creating account...' : 'Sign Up'}
        </motion.button>
      </form>

      <motion.p
        className="text-center text-purple-300/70 mt-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.5 }}
      >
        Already have an account?{' '}
        <Link href="/auth/login" className="text-transparent bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text font-semibold hover:from-purple-300 hover:to-cyan-300 transition-colors">
          Sign in
        </Link>
      </motion.p>
    </motion.div>
  )
}
