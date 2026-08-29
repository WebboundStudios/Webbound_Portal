'use client'

import React, { useState, useEffect } from 'react'
import {
  X,
  Play,
  Pause,
  Volume2,
  Maximize2,
} from 'lucide-react'
import type { VideoGuideItem } from '../types/help.types'

interface VideoPlayerModalProps {
  video: VideoGuideItem | null
  onClose: () => void
}

export function VideoPlayerModal({
  video,
  onClose,
}: VideoPlayerModalProps) {
  const [isPlaying, setIsPlaying] = useState(true)

  // Escape key handler
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && video) {
        onClose()
      }
    }
    if (video) {
      window.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'unset'
    }
  }, [video, onClose])

  if (!video) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
      className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity animate-in fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-3xl rounded-3xl bg-[#141418] border border-zinc-800 shadow-2xl overflow-hidden z-10 animate-in zoom-in-95 duration-150 space-y-4">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-zinc-800 flex items-center justify-between bg-[#111114]">
          <div className="space-y-0.5 truncate pr-4">
            <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400">
              Video Walkthrough • {video.duration}
            </span>
            <h2 id="video-modal-title" className="text-sm sm:text-base font-bold text-white tracking-tight truncate">
              {video.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close video player"
            className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors cursor-pointer flex-shrink-0 min-h-[36px] min-w-[36px] flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Video Canvas Mockup with Interactive Overlay */}
        <div className="relative aspect-video w-full bg-black overflow-hidden group">
          <img
            src={video.thumbnailUrl}
            alt={video.title}
            className="w-full h-full object-cover opacity-70"
          />

          {/* Ambient center button */}
          <button
            type="button"
            aria-label={isPlaying ? 'Pause video' : 'Play video'}
            onClick={() => setIsPlaying(!isPlaying)}
            className="absolute inset-0 w-full h-full flex items-center justify-center cursor-pointer bg-transparent border-0"
          >
            <div className="w-16 h-16 rounded-full bg-indigo-600/90 hover:bg-indigo-500 text-white flex items-center justify-center shadow-2xl shadow-indigo-600/50 transition-transform hover:scale-105">
              {isPlaying ? (
                <Pause className="w-7 h-7 fill-white" />
              ) : (
                <Play className="w-7 h-7 fill-white ml-1" />
              )}
            </div>
          </button>

          {/* Scrubber & Controls Bar */}
          <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black/90 via-black/50 to-transparent space-y-2 pointer-events-none">
            {/* Scrubber Progress */}
            <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
              <div className="h-full bg-indigo-500 rounded-full w-2/5 animate-pulse" />
            </div>

            {/* Bottom Controls */}
            <div className="flex items-center justify-between text-xs text-zinc-300 pointer-events-auto">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setIsPlaying(!isPlaying)}
                  aria-label={isPlaying ? 'Pause' : 'Play'}
                  className="hover:text-white transition-colors"
                >
                  {isPlaying ? (
                    <Pause className="w-4 h-4" />
                  ) : (
                    <Play className="w-4 h-4" />
                  )}
                </button>
                <span className="text-[11px] font-mono text-zinc-400">
                  01:24 / {video.duration}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Volume2 className="w-4 h-4 text-zinc-400 hover:text-white cursor-pointer" />
                <Maximize2 className="w-4 h-4 text-zinc-400 hover:text-white cursor-pointer" />
              </div>
            </div>
          </div>
        </div>

        {/* Video Description */}
        <div className="p-5 pt-1 space-y-1">
          <p className="text-xs text-zinc-300 leading-relaxed">
            {video.description}
          </p>
        </div>
      </div>
    </div>
  )
}
