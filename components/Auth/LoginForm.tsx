'use client'

import { FormEvent, useState } from 'react'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import toast from 'react-hot-toast'
import { motion } from 'framer-motion'

/**
 * Login form component
 * Handles email/password and Google OAuth login
 */
export function LoginForm() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [shake, setShake] = useState(false)
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  })

  /**
   * Handle form submission
   */
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const result = await signIn('credentials', {
        email: formData.email,
        password: formData.password,
        redirect: false,
      })

      if (result?.error) {
        setShake(true)
        toast.error(result.error)
        setTimeout(() => setShake(false), 500)
      } else if (result?.ok) {
        toast.success('Login successful!')
        router.push('/scan')
      }
    } catch {
      setShake(true)
      toast.error('An error occurred during login')
      setTimeout(() => setShake(false), 500)
    } finally {
      setIsLoading(false)
    }
  }

  /**
   * Handle Google OAuth login
   */
  const handleGoogleLogin = async () => {
    setIsLoading(true)
    try {
      await signIn('google', { redirect: false })
      router.push('/scan')
    } catch {
      toast.error('Google login failed')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <motion.div
      className={`w-full max-w-md mx-auto p-8 rounded-2xl backdrop-blur-xl bg-gradient-to-br from-slate-900/80 via-purple-900/80 to-slate-900/80 border border-purple-500/30 ${
        shake ? 'animate-shake' : ''
      } shadow-2xl`}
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
        <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent mb-2">Welcome Back</h1>
        <p className="text-purple-200/80 mb-8">Sign in to your account to continue</p>
      </motion.div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Email field */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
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

        {/* Password field */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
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
        </motion.div>

        {/* Submit button */}
        <motion.button
          type="submit"
          disabled={isLoading}
          className="w-full py-3 px-4 rounded-lg bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 text-white font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-purple-500/50"
          whileHover={{ scale: 1.02, boxShadow: '0 10px 30px rgba(168, 85, 247, 0.8)' }}
          whileTap={{ scale: 0.98 }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          {isLoading ? 'Signing in...' : 'Sign In'}
        </motion.button>
      </form>

      {/* Divider */}
      <motion.div
        className="relative my-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.5 }}
      >
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-purple-500/30"></div>
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-2 bg-gradient-to-br from-slate-900/80 via-purple-900/80 to-slate-900/80 text-purple-300/70">Or continue with</span>
        </div>
      </motion.div>

      {/* Google button */}
      <motion.button
        type="button"
        onClick={handleGoogleLogin}
        disabled={isLoading}
        className="w-full py-3 px-4 rounded-lg border border-purple-500/30 bg-slate-950/50 backdrop-blur-sm text-purple-200 font-semibold hover:bg-slate-950/80 hover:border-cyan-500/50 disabled:opacity-50 transition-all flex items-center justify-center gap-2 shadow-lg"
        whileHover={{ scale: 1.02, boxShadow: '0 10px 30px rgba(34, 197, 234, 0.3)' }}
        whileTap={{ scale: 0.98 }}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.65, duration: 0.5 }}
      >
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path d="M18.77 7.46H17V5.25h-2.5v2.21h-2.606v2.494H14.5v7.04h2.5v-7.03h1.77v-2.494zM6.5 16.25c-2.493 0-4.5-2.25-4.5-5s2.007-5 4.5-5c1.396 0 2.885.666 3.759 1.667.52.615.974 1.455 1.159 2.333H9.75c-.216-.631-.611-1.315-1.184-1.948-.823-.919-2.023-1.502-3.566-1.502-2.34 0-4.237 1.926-4.237 4.45s1.897 4.45 4.237 4.45c1.543 0 2.743-.583 3.566-1.502.573-.633.968-1.317 1.184-1.948h2.668c-.185.878-.639 1.718-1.159 2.333-.874 1.001-2.363 1.667-3.759 1.667z" />
        </svg>
        Google
      </motion.button>

      {/* Register link */}
      <motion.p
        className="text-center text-purple-300/70 mt-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.5 }}
      >
        Don&apos;t have an account?{' '}
        <Link href="/auth/register" className="text-transparent bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text font-semibold hover:from-purple-300 hover:to-cyan-300 transition-colors">
          Sign up
        </Link>
      </motion.p>
    </motion.div>
  )
}
