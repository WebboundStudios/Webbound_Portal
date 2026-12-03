import React from 'react'
import localFont from 'next/font/local'
import {
  Monitor,
  Bug,
  BarChart3,
  MessageSquare,
} from 'lucide-react'

// Self-hosted to avoid Next.js 16.3 Turbopack #99114 when Google Fonts returns /l/font?kit= URLs
const caveat = localFont({
  src: './fonts/caveat-latin.woff2',
  weight: '400 700',
  style: 'normal',
  display: 'swap',
})

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const features = [
    {
      icon: Monitor,
      title: 'Manage Your Website',
      description: 'View content, updates & more',
    },
    {
      icon: Bug,
      title: 'Raise Issues',
      description: 'Report any bugs or changes',
    },
    {
      icon: BarChart3,
      title: 'Track Progress',
      description: "See what's in progress",
    },
    {
      icon: MessageSquare,
      title: 'Direct Communication',
      description: 'Stay in touch with our team',
    },
  ]

  return (
    <div className="fixed inset-0 w-full h-[100dvh] max-h-[100dvh] overflow-hidden bg-[#f8fafc] text-slate-900 flex flex-col justify-between selection:bg-blue-600 selection:text-white z-0">
      {/* ── Background Subtle Ambient Curves (Contained to prevent any horizontal/vertical scroll) ─── */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
        <div className="absolute top-0 right-0 w-[550px] h-[550px] bg-gradient-to-bl from-blue-100/60 via-blue-50/20 to-transparent rounded-full blur-3xl -mr-32 -mt-32" />
        <div className="absolute bottom-0 left-0 w-[450px] h-[450px] bg-gradient-to-tr from-sky-100/50 via-blue-50/20 to-transparent rounded-full blur-3xl -ml-28 -mb-28" />

        {/* Decorative concentric atmospheric wave in top right */}
        <svg
          className="absolute top-0 right-0 w-[600px] h-[600px] opacity-35 -mr-20 -mt-20"
          viewBox="0 0 600 600"
          fill="none"
        >
          <circle cx="500" cy="100" r="180" stroke="#93c5fd" strokeWidth="1" strokeDasharray="4 4" />
          <circle cx="500" cy="100" r="280" stroke="#bfdbfe" strokeWidth="1" />
          <circle cx="500" cy="100" r="380" stroke="#dbeafe" strokeWidth="1" strokeDasharray="6 6" />
          <circle cx="500" cy="100" r="480" stroke="#eff6ff" strokeWidth="1.2" />
        </svg>
      </div>

      {/* ── Top Global Navigation Bar ───────────────────────────────── */}
      <header className="w-full px-4 sm:px-8 lg:px-16 xl:px-20 pt-3 sm:pt-5 pb-1 flex items-center justify-between z-30 shrink-0">
        <span className="text-xs sm:text-sm font-semibold tracking-tight text-slate-600">
          Client Portal
        </span>
      </header>

      {/* ── Main Content Grid (Left Hero & Visual / Right Card) ─────── */}
      <main className="w-full flex-1 flex flex-col lg:grid lg:grid-cols-12 min-h-0 relative z-10 px-0 pb-0 pt-0 gap-4 lg:gap-10 items-center justify-center overflow-hidden">
        {/* Left Column: Value Proposition, 2x2 Features & Corner Tablet Mockup (Desktop Only) */}
        <div className="hidden lg:flex lg:col-span-7 h-full flex-col justify-end gap-2 lg:gap-3 relative min-h-0 pb-0">
          {/* Top text and features with comfortable left padding */}
          <div className="space-y-3 sm:space-y-4 px-8 sm:px-12 lg:px-16 xl:px-20 mb-1">
            {/* Main Headline & Subtitle */}
            <div className="space-y-1.5">
              <h1 className="text-2xl sm:text-3xl lg:text-[36px] xl:text-[40px] font-extrabold text-slate-900 tracking-tight leading-[1.15]">
                Manage your website,<br />
                <span className="text-blue-600">all in one place.</span>
              </h1>

              <p className="text-xs sm:text-[13px] text-slate-500 max-w-lg leading-relaxed">
                Access your website, track updates, raise issues, and stay connected with your service team — anytime, anywhere.
              </p>
            </div>

            {/* 2x2 Feature Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 max-w-lg pt-1">
              {features.map((item, idx) => {
                const Icon = item.icon
                return (
                  <div key={idx} className="flex items-center gap-3">
                    <div className="w-8.5 h-8.5 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 shrink-0 shadow-2xs">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-800 leading-snug">
                        {item.title}
                      </p>
                      <p className="text-[11px] text-slate-500 leading-tight mt-0.5">
                        {item.description}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Bottom Desk Setup & Tablet pinned directly to the bottom-left corner */}
          <div className="relative w-full select-none -mt-1 lg:-mt-2">
            {/* Handwritten Note with Curved Arrow pointing into the tablet */}
            <div className="absolute right-6 sm:right-16 lg:right-48 xl:right-36 top-0 z-20 select-none -rotate-2">
              <span
                className="text-lg sm:text-xl font-bold leading-none text-blue-600 tracking-wide block text-right"
                style={{ fontFamily: caveat.style.fontFamily }}
              >
                Your website,<br />
                <span className="inline-block translate-x-1">your control.</span>
              </span>
              <svg
                className="w-10 h-8 text-blue-500 ml-auto mr-2 mt-1"
                viewBox="0 0 50 40"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M 38 2 C 36 14, 26 24, 12 28" />
                <path d="M 21 21 L 12 28 L 17 35" />
              </svg>
            </div>

            <div className="relative w-[110%] max-w-[660px] xl:max-w-[760px] 2xl:max-w-[840px] -mb-1 rounded-[2rem] border border-slate-200 bg-white p-3 shadow-xl">
              <div className="flex min-h-[260px] overflow-hidden rounded-[1.4rem] bg-slate-50">
                <div className="hidden sm:flex w-32 shrink-0 flex-col gap-4 bg-slate-900 p-5">
                  <div className="h-2 w-14 rounded-full bg-slate-500" />
                  <div className="h-7 rounded-lg bg-blue-600" />
                  <div className="h-2 w-16 rounded-full bg-slate-700" />
                  <div className="h-2 w-12 rounded-full bg-slate-700" />
                  <div className="h-2 w-14 rounded-full bg-slate-700" />
                </div>
                <div className="flex-1 space-y-5 p-5 sm:p-7">
                  <div className="space-y-2">
                    <div className="h-4 w-36 rounded-full bg-slate-300" />
                    <div className="h-2 w-52 max-w-full rounded-full bg-slate-200" />
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="h-20 rounded-xl border border-slate-200 bg-white p-3">
                      <div className="h-2 w-12 rounded-full bg-slate-200" />
                      <div className="mt-4 h-3 w-16 rounded-full bg-blue-200" />
                    </div>
                    <div className="h-20 rounded-xl border border-slate-200 bg-white p-3">
                      <div className="h-2 w-12 rounded-full bg-slate-200" />
                      <div className="mt-4 h-3 w-10 rounded-full bg-emerald-200" />
                    </div>
                    <div className="h-20 rounded-xl border border-slate-200 bg-white p-3">
                      <div className="h-2 w-12 rounded-full bg-slate-200" />
                      <div className="mt-4 h-3 w-12 rounded-full bg-violet-200" />
                    </div>
                  </div>
                  <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-4">
                    <div className="h-2 w-28 rounded-full bg-slate-200" />
                    <div className="h-8 rounded-lg bg-slate-50" />
                    <div className="h-8 rounded-lg bg-slate-50" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Floating Elevated Auth Card */}
        <div className="w-full lg:col-span-5 h-full flex flex-col items-center justify-center min-h-0 py-2 sm:py-4 px-3 sm:px-6 lg:pr-14 xl:pr-20">
          {children}
        </div>
      </main>
    </div>
  )
}
