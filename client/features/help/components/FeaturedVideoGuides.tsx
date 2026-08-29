'use client'

import React from 'react'
import {
  Play,
  Clock,
  Eye,
  Video,
  Sparkles,
} from 'lucide-react'
import type { VideoGuideItem } from '../types/help.types'

interface FeaturedVideoGuidesProps {
  videos: VideoGuideItem[]
  onSelectVideo: (video: VideoGuideItem) => void
}

export function FeaturedVideoGuides({
  videos,
  onSelectVideo,
}: FeaturedVideoGuidesProps) {
  if (videos.length === 0) return null

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-text-primary flex items-center gap-2">
            <Video className="w-4 h-4 text-accent" />
            <span>Featured Video Tutorials</span>
          </h2>
          <p className="text-xs text-text-secondary">
            Bite-sized visual walkthroughs showing how to manage your studio portal
          </p>
        </div>
        <span className="text-xs text-text-tertiary font-mono">
          {videos.length} Videos Available
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {videos.map((vid) => (
          <div
            key={vid.id}
            onClick={() => onSelectVideo(vid)}
            className="rounded-2xl bg-surface-card border border-border hover:border-border-strong transition-all duration-150 overflow-hidden cursor-pointer group shadow-sm flex flex-col justify-between"
          >
            {/* Thumbnail with Play Overlay */}
            <div className="relative aspect-video w-full overflow-hidden bg-surface-overlay">
              <img
                src={vid.thumbnailUrl}
                alt={vid.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-90"
              />
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/15 transition-colors">
                <div className="w-10 h-10 rounded-full bg-primary group-hover:bg-accent-hover text-primary-foreground flex items-center justify-center shadow-lg transition-transform group-hover:scale-110">
                  <Play className="w-4 h-4 fill-primary-foreground ml-0.5" />
                </div>
              </div>

              {/* Duration Badge */}
              <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded-lg bg-black/80 backdrop-blur-sm border border-white/10 text-[10px] font-mono font-semibold text-white flex items-center gap-1">
                <Clock className="w-3 h-3" />
                <span>{vid.duration}</span>
              </div>
            </div>

            {/* Content Details */}
            <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
              <div className="space-y-1">
                <div className="flex items-center justify-between text-[10px]">
                  <span className="font-semibold text-accent uppercase tracking-wider">
                    {vid.category}
                  </span>
                  <span className="text-text-tertiary flex items-center gap-1 font-mono">
                    <Eye className="w-3 h-3" />
                    <span>{vid.views} views</span>
                  </span>
                </div>
                <h3 className="text-xs font-bold text-text-primary group-hover:text-accent transition-colors line-clamp-2 leading-snug">
                  {vid.title}
                </h3>
              </div>

              <p className="text-[11px] text-text-secondary line-clamp-2 leading-relaxed pt-1 border-t border-border">
                {vid.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
