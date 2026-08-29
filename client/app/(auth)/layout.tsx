import React from 'react'
import Image from 'next/image'

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen w-full flex bg-background">
      {/* ── Left Panel — Brand / Value Prop ─────────────────────── */}
      <div className="hidden lg:flex lg:w-[52%] xl:w-[55%] relative overflow-hidden flex-col">
        {/* Background gradient — deep dark amber / black */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#241705] via-[#120c02] to-[#010102]" />

        {/* Mesh grid overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(245,166,35,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(245,166,35,0.04)_1px,transparent_1px)] bg-[size:40px_40px]" />

        {/* Ambient orbs */}
        <div className="absolute top-[-15%] right-[-10%] w-[500px] h-[500px] bg-[#F5A623]/15 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[350px] h-[400px] bg-amber-600/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute top-[40%] left-[30%] w-[200px] h-[200px] bg-amber-400/10 rounded-full blur-[80px] pointer-events-none" />

        {/* Content */}
        <div className="relative z-10 flex flex-col h-full p-10 xl:p-14">
          {/* Brand mark */}
          <div className="flex items-center gap-3">
            <div className="relative w-9 h-9 rounded-xl overflow-hidden shadow-[0_4px_20px_rgba(245,166,35,0.30)] border border-amber-500/30 shrink-0">
              <Image
                src="/android-chrome-512x512.png"
                alt="Webbound Logo"
                width={36}
                height={36}
                className="w-full h-full object-cover"
                priority
              />
            </div>
            <span className="font-bold text-lg tracking-tight text-white">Webbound</span>
          </div>

          {/* Main headline */}
          <div className="mt-auto mb-auto pt-16">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-xs font-semibold text-accent/90 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              Client Management Portal
            </div>

            <h1 className="text-4xl xl:text-5xl font-bold text-white leading-[1.1] tracking-tight mb-4">
              Your website,
              <br />
              <span className="gradient-text">fully in your hands.</span>
            </h1>

            <p className="text-base text-white/60 leading-relaxed max-w-md">
              Monitor analytics, manage content, track leads, and communicate with your Webbound team — all in one beautifully designed portal.
            </p>

            {/* Feature chips */}
            <div className="flex flex-wrap gap-2 mt-8">
              {[
                '✦ Real-time Analytics',
                '✦ Content CMS',
                '✦ Lead Tracking',
                '✦ E-Commerce Tools',
                '✦ 24/7 Support',
              ].map((feature) => (
                <span
                  key={feature}
                  className="px-3 py-1.5 rounded-full text-xs font-medium bg-white/5 border border-white/10 text-white/70 hover:bg-white/8 hover:border-white/20 transition-colors"
                >
                  {feature}
                </span>
              ))}
            </div>
          </div>

          {/* Testimonial */}
          <div className="mt-auto p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
            <p className="text-sm text-white/70 leading-relaxed mb-4 italic">
              &ldquo;The Webbound portal has completely transformed how we manage our online presence. Everything we need is just a click away.&rdquo;
            </p>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center text-white text-xs font-bold">
                A
              </div>
              <div>
                <p className="text-xs font-semibold text-white">Arjun Mehta</p>
                <p className="text-[11px] text-white/50">Founder, Aura Architecture Studio</p>
              </div>
              <div className="ml-auto flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-3.5 h-3.5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Right Panel — Auth Form ──────────────────────────────── */}
      <div className="flex-1 flex flex-col min-h-screen bg-background">
        {/* Top bar */}
        <header className="flex items-center justify-between p-6 sm:p-8">
          {/* Mobile logo (hidden on large screens where left panel shows) */}
          <div className="lg:hidden flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-accent to-purple-600 flex items-center justify-center text-white font-bold text-sm">
              W
            </div>
            <span className="font-bold text-sm text-text-primary">Webbound</span>
          </div>
          <div className="hidden lg:block" />

          <a
            href="https://webbound.in"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-text-tertiary hover:text-text-primary transition-colors"
          >
            webbound.in →
          </a>
        </header>

        {/* Form content */}
        <main className="flex-1 flex items-center justify-center px-4 sm:px-8 py-4">
          {children}
        </main>

        {/* Footer */}
        <footer className="p-6 sm:p-8 text-center">
          <p className="text-[11px] text-text-tertiary">
            © {new Date().getFullYear()} Webbound Technologies · End-to-end encrypted session
          </p>
        </footer>
      </div>
    </div>
  )
}
