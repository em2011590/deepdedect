'use client'

import dynamic from 'next/dynamic'

// Import AnimatedHero with SSR disabled to prevent hydration mismatches
const AnimatedHero = dynamic(() => import('@/components/AnimatedHero').then(mod => mod.AnimatedHero), {
  ssr: false,
  loading: () => <LoadingPlaceholder />
})

function LoadingPlaceholder() {
  return (
    <div className="flex-1 flex flex-col bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 min-h-screen">
      <div className="flex-1 flex items-center justify-center">
        <div className="text-white text-center">
          <p>Loading...</p>
        </div>
      </div>
    </div>
  )
}

/**
 * Landing page / home page with enhanced animations
 */
export default function Home() {
  return (
    <div className="flex-1 flex flex-col bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 overflow-hidden relative">
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-20 left-10 w-72 h-72 bg-purple-600/20 rounded-full blur-3xl"
          style={{ animation: 'pulse 8s ease-in-out infinite' }}
        />
        <div
          className="absolute -bottom-32 -right-32 w-96 h-96 bg-cyan-600/20 rounded-full blur-3xl"
          style={{ animation: 'pulse 10s ease-in-out infinite 1s' }}
        />
        <div
          className="absolute top-1/2 left-1/3 w-80 h-80 bg-pink-600/20 rounded-full blur-3xl"
          style={{ animation: 'pulse 12s ease-in-out infinite 2s' }}
        />
      </div>

      <AnimatedHero />

      {/* Footer */}
      <footer className="border-t border-white/10 bg-slate-950/50 backdrop-blur-md py-8 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white/50 text-sm">
          <p>© 2025 DeepScan. Protecting against deepfakes with AI.</p>
        </div>
      </footer>

      <style>{`
        @keyframes pulse {
          0%, 100% {
            opacity: 0.3;
            transform: scale(1);
          }
          50% {
            opacity: 0.5;
            transform: scale(1.05);
          }
        }
      `}</style>
    </div>
  )
}
