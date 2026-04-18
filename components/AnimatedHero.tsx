'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Zap, Eye, Brain, Shield, Sparkles, ArrowRight, CheckCircle } from 'lucide-react'
import { ANIMATION_PRESETS, getStaggerAnimations, getScrollAnimation } from '@/lib/animations'

export function AnimatedHero() {
  const features = [
    {
      icon: <Brain className="w-10 h-10" />,
      title: 'Advanced AI Detection',
      description: 'Uses deep learning to analyze 5 key factors for deepfake detection',
      gradient: 'from-violet-500 to-purple-600',
    },
    {
      icon: <Zap className="w-10 h-10" />,
      title: 'Lightning Fast',
      description: 'Client-side TensorFlow.js processing for instant results',
      gradient: 'from-cyan-500 to-blue-600',
    },
    {
      icon: <Eye className="w-10 h-10" />,
      title: 'Detailed Analysis',
      description: 'Visualize facial landmarks and get confidence scores',
      gradient: 'from-pink-500 to-rose-600',
    },
    {
      icon: <Shield className="w-10 h-10" />,
      title: 'Privacy First',
      description: 'Your images are processed securely and never stored on our servers',
      gradient: 'from-emerald-500 to-teal-600',
    },
  ]

  const stats = [
    { label: '99.8%', desc: 'Detection Accuracy' },
    { label: '<500ms', desc: 'Avg. Processing Time' },
    { label: '5 Factors', desc: 'AI Analysis Points' },
    { label: '100%', desc: 'Privacy Protected' },
  ]

  const staggerAnimations = getStaggerAnimations(features.length, 0.12)

  return (
    <>
      {/* Hero section */}
      <motion.section
        className="flex-1 max-w-7xl mx-auto w-full px-4 py-12 sm:px-6 lg:px-8 flex flex-col items-center justify-center text-center gap-8 relative z-10"
        initial="hidden"
        animate="visible"
        variants={staggerAnimations.container}
        suppressHydrationWarning
      >
        {/* Floating badge with pulse effect */}
        <motion.div
          className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500/30 to-pink-500/30 border border-purple-400/50 rounded-full px-4 py-2 backdrop-blur-md"
          variants={staggerAnimations.item}
          custom={0}
          whileHover={{ scale: 1.05 }}
          suppressHydrationWarning
        >
          <motion.div animate={{ rotate: 360 }} transition={{ duration: 3, repeat: Infinity }}>
            <Sparkles className="w-4 h-4 text-purple-300" />
          </motion.div>
          <span className="text-sm font-medium text-white/90">✨ Powered by Advanced ML</span>
        </motion.div>

        {/* Hero title with gradient animation */}
        <motion.div variants={staggerAnimations.item} custom={1} className="space-y-4" suppressHydrationWarning>
          <h1 className="text-6xl md:text-7xl font-black tracking-tight leading-tight">
            <motion.span 
              className="block bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent drop-shadow-lg"
              animate={{ backgroundPosition: ['0%', '100%', '0%'] }}
              style={{ backgroundSize: '200% 200%' }}
              transition={{ duration: 8, repeat: Infinity }}
            >
              Detect Deepfakes
            </motion.span>
            <span className="block text-white mt-2">With AI Precision</span>
          </h1>
        </motion.div>

        {/* Hero description */}
        <motion.p
          variants={staggerAnimations.item}
          custom={2}
          className="text-xl md:text-2xl text-white/70 max-w-2xl leading-relaxed"
          suppressHydrationWarning
        >
          DeepScan uses cutting-edge machine learning to analyze facial features and detect AI-generated
          synthetic media. Get instant, accurate results with comprehensive factor breakdowns.
        </motion.p>

        {/* Hero illustration box */}
        <motion.div
          variants={staggerAnimations.item}
          custom={3}
          className="relative w-full max-w-2xl h-72 rounded-2xl overflow-hidden border border-white/10 bg-gradient-to-br from-purple-500/20 via-slate-900/50 to-cyan-500/20 backdrop-blur-sm p-8 group cursor-pointer"
          whileHover={{ borderColor: 'rgba(255,255,255,0.3)' }}
          suppressHydrationWarning
        >
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-purple-600/10 via-transparent to-cyan-600/10"
            animate={{ opacity: [0.3, 0.6, 0.3], scale: [1, 1.05, 1] }}
            transition={{ duration: 4, repeat: Infinity }}
          />
          <div className="relative h-full flex flex-col items-center justify-center gap-4 z-10">
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-purple-500/50">
                <Eye className="w-10 h-10 text-white" />
              </div>
            </motion.div>
            <motion.div className="text-center space-y-1" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
              <p className="text-white font-bold text-lg">Upload an Image</p>
              <p className="text-white/60 text-sm">We'll analyze it instantly</p>
            </motion.div>
          </div>
        </motion.div>

        {/* CTA buttons */}
        <motion.div
          variants={staggerAnimations.item}
          custom={4}
          className="flex flex-col sm:flex-row gap-4 justify-center pt-4"
          suppressHydrationWarning
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link
              href="/auth/register"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold transition-all shadow-lg hover:shadow-2xl hover:shadow-pink-500/50"
            >
              Try Free Now
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link
              href="#features"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border-2 border-white/30 text-white hover:bg-white/10 font-bold transition-all hover:border-white/50"
            >
              Learn More
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </motion.div>
      </motion.section>

      {/* Stats section */}
      <section className="py-16 relative z-10 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
            initial="hidden"
            whileInView="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.15 },
              },
            }}
            viewport={{ once: true }}
            suppressHydrationWarning
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="text-center"
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 },
                }}
              >
                <motion.div className="text-3xl md:text-4xl font-black bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  {stat.label}
                </motion.div>
                <p className="text-white/60 mt-2">{stat.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features section */}
      <section id="features" className="py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            {...getScrollAnimation(0.3)}
            suppressHydrationWarning
          >
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
              Powerful Features
            </h2>
            <p className="text-white/60 max-w-2xl mx-auto text-lg">
              Experience state-of-the-art deepfake detection with 5-factor AI analysis
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            initial="hidden"
            whileInView="visible"
            variants={staggerAnimations.container}
            viewport={{ once: true, amount: 0.2 }}
            suppressHydrationWarning
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                variants={staggerAnimations.item}
                custom={index}
                whileHover={{ translateY: -8, scale: 1.02 }}
                className="group relative rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm p-8 hover:bg-white/10 transition-all overflow-hidden"
                suppressHydrationWarning
              >
                {/* Gradient border effect */}
                <motion.div
                  className={`absolute inset-0 rounded-xl bg-gradient-to-r ${feature.gradient} opacity-0 group-hover:opacity-10 transition-opacity`}
                  whileHover={{ opacity: 0.1 }}
                />

                <div className="relative z-10 space-y-4">
                  <motion.div
                    className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-r ${feature.gradient} text-white shadow-lg`}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    {feature.icon}
                  </motion.div>
                  <h3 className="text-lg font-bold text-white">
                    {feature.title}
                  </h3>
                  <p className="text-white/60 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Analysis factors section */}
      <section className="py-24 relative z-10 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            {...getScrollAnimation(0.3)}
            suppressHydrationWarning
          >
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
              5-Factor AI Analysis
            </h2>
            <p className="text-white/60 max-w-2xl mx-auto text-lg">
              Our proprietary algorithm analyzes multiple facial characteristics
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
            initial="hidden"
            whileInView="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.1 },
              },
            }}
            viewport={{ once: true }}
            suppressHydrationWarning
          >
            {[
              { title: 'Landmark Geometry', desc: 'Analyzes facial structure consistency' },
              { title: 'Texture Frequency', desc: 'Detects unnatural skin smoothness' },
              { title: 'Eye Region Analysis', desc: 'Examines iris and pupil characteristics' },
              { title: 'Color & Lighting', desc: 'Identifies artificial lighting patterns' },
              { title: 'Compression Artifacts', desc: 'Detects encoding anomalies' },
              { title: 'Confidence Scoring', desc: 'Weighted analysis for accuracy' },
            ].map((factor, index) => (
              <motion.div
                key={index}
                className="flex gap-4 p-6 rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-all"
                variants={{
                  hidden: { opacity: 0, x: index % 2 === 0 ? -20 : 20 },
                  visible: { opacity: 1, x: 0 },
                }}
                whileHover={{ scale: 1.02, x: index % 2 === 0 ? 10 : -10 }}
              >
                <CheckCircle className="w-6 h-6 text-purple-400 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="text-white font-bold mb-2">{factor.title}</h4>
                  <p className="text-white/60">{factor.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA section */}
      <section className="py-24 relative z-10">
        <motion.div
          className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 rounded-2xl border border-white/10 bg-gradient-to-r from-purple-600/20 to-pink-600/20 backdrop-blur-sm p-12 text-center"
          {...getScrollAnimation(0.4)}
          suppressHydrationWarning
        >
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
            Ready to Detect Deepfakes?
          </h2>
          <p className="text-white/70 max-w-2xl mx-auto text-lg mb-8">
            Start scanning images instantly. No credit card required.
          </p>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link
              href="/auth/register"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold transition-all shadow-lg hover:shadow-2xl hover:shadow-pink-500/50"
            >
              Get Started Free
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </>
  )
}
