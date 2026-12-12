'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react'
import Image from 'next/image'

interface VideoItem {
  video?: string
  thumbnail?: string
  title: string
  url?: string
  caption?: string
  brand?: string
  logo?: string
}

function ProjectMedia({ item }: { item: VideoItem }) {
  // Long-form lives in 16:9 thumbnails; shorts/reels are 9:16 video. Give
  // each its own aspect box so nothing is force-cropped into the wrong
  // frame (Ian 2026-12-11: the long-form ones "looked messed up"). Media
  // is contained, never cover-cropped, so the whole preview shows.
  const landscape = !!item.thumbnail && !item.video
  const frame = `relative w-full ${
    landscape ? 'aspect-video' : 'aspect-[9/16]'
  } rounded-xl overflow-hidden border border-white/10 bg-black`

  if (item.video) {
    return (
      <div className={frame}>
        <video
          src={item.video}
          controls
          preload="metadata"
          className="w-full h-full object-contain"
          playsInline
          muted
        />
      </div>
    )
  }
  if (item.thumbnail && item.url) {
    return (
      <a
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        className={`${frame} block`}
      >
        <Image
          src={item.thumbnail}
          alt={item.title}
          fill
          sizes="(max-width: 768px) 92vw, 560px"
          className="object-contain"
        />
      </a>
    )
  }
  return null
}

const allVideos: VideoItem[] = [
  {
    thumbnail: '/other-yt-j2uRwcV7Ct8.jpg',
    title: 'Piñata Farms — Top 8 Fake News Pranks',
    url: 'https://www.youtube.com/watch?v=j2uRwcV7Ct8',
    caption:
      'Gave Claude a specific prompt on how to create this video and the AI one-shotted it: pulled the clips, found the sounds I wanted, edited it, made the transitions, created the thumbnail. Now at ~67K views.',
  },
  {
    thumbnail: '/other-yt-kAHhqy4WMEY.jpg',
    title: '$100 to $100K — Help The Homeless (Ep 1)',
    url: 'https://www.youtube.com/watch?v=kAHhqy4WMEY',
    caption:
      '~1.1k views on YouTube long-form. A cool series I started in collaboration with a local charity.',
  },
  {
    video: '/Instagram (1).mp4',
    title: 'Helping A Friend In Need',
    url: 'https://www.youtube.com/shorts/ao4vumHIPyw',
    caption: 'I love this creative, super clean editing & story telling. And this was a very special moment for me I caught on my meta glasses',
  },
  {
    video: '/Ian Sidman iansidmann Instagram photos and videos.mp4',
    title: 'College Campus Videos',
    url: 'https://www.instagram.com/p/CvasSHLrptX/',
    caption: "Good content sometimes takes being uncomfortable. I'd walk around for hours doing stuff like this.",
  },
  {
    video: '/NO KID SLEEPS ON THE FLOOR IN OUR TOWN on Instagram With our bed.mp4',
    title: 'Sleep In Heavenly Peace',
    url: 'https://www.instagram.com/reel/DF8OjWsJlIE/',
    caption: 'Non-profit content. All freestyle on recording day — came up with the hook on the spot to demonstrate the problem.',
  },
  {
    video: '/Instagram (2).mp4',
    title: 'My Favorite Series Idea Ever!',
    url: 'https://www.instagram.com/p/DEdXd_0TLjh/',
    caption: '$100 to $100,000 YouTube series. Viral format — plan to continue once execution is dialed.',
  },
  {
    video: '/brickad.mp4',
    title: 'Brick Ad',
    url: 'https://getbrick.app/',
    caption: 'Best performing ad 1st on website',
    brand: 'Brick',
    logo: '/brick logo.png',
  },
  {
    video: '/Charity Karaoke Sing For A Cause on Instagram 40000 Raised.mp4',
    title: 'Charity Karaoke',
    url: 'https://www.instagram.com/charitykaraoke/',
    caption: '20 days, no plan, no connections. Packed the venue — media played a big role in the turnout.',
  },
  {
    video: '/scenerAd.mp4',
    title: 'Scener Ad',
    url: 'https://www.tiktok.com/@gymjunkie69_/video/6960848726550121734',
    caption: '16.3k organic views',
    brand: 'Scener',
    logo: '/scener-logo-700x389.jpg',
  },
  {
    video: '/Better Edit.mp4',
    title: 'Thousand Oaks Street Fair',
    url: 'https://www.instagram.com/p/DBhP4v5qz/?hl=en',
    caption: 'Hired day-of. Filmed creatives for multiple charities and sponsors at the biggest event of the year in my city.',
  },
]

const ROTATE_MS = 5000

export default function OtherVideos({ embedded = false }: { embedded?: boolean }) {
  // One project at a time, front and center. The feature slowly rotates
  // through the list on its own and pauses the moment someone takes over
  // (Ian 2026-12-11: "one at a time… slowly rotate which is in front").
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const count = allVideos.length

  const go = useCallback(
    (dir: 1 | -1) => setIndex((i) => (i + dir + count) % count),
    [count]
  )

  // Auto-advance. Pauses on hover/focus/touch so it never yanks a card
  // out from under someone who's reading or watching.
  const pausedRef = useRef(paused)
  pausedRef.current = paused
  useEffect(() => {
    if (count <= 1) return undefined
    const id = window.setInterval(() => {
      if (!pausedRef.current) setIndex((i) => (i + 1) % count)
    }, ROTATE_MS)
    return () => window.clearInterval(id)
  }, [count])

  const active = allVideos[index]
  const landscape = !!active.thumbnail && !active.video
  // Landscape (long-form) needs a wider column so the 16:9 preview can
  // breathe; portrait shorts stay narrow.
  const columnWidth = landscape ? 'max-w-[560px]' : 'max-w-[330px]'

  return (
    <section className={`${embedded ? 'py-8 px-0' : 'py-16 px-6'}`}>
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: embedded ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: embedded ? 0.35 : 0.6 }}
          className={`text-center ${embedded ? 'mb-5' : 'mb-8'}`}
        >
          {!embedded ? (
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Favorite Projects</h2>
          ) : (
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gray-500">
              Ads, long-form &amp; selects
            </p>
          )}
        </motion.div>

        <div
          className="relative mx-auto w-full max-w-[640px]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
        >
          {/* The single, centered feature. Fixed-ish height band keeps the
              arrows and dots from jumping as cards swap. */}
          <div className="flex min-h-[460px] items-center justify-center sm:min-h-[520px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.96, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: -10 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                className={`mx-auto w-full ${columnWidth} space-y-3`}
              >
                {active.logo && (
                  <div className="flex items-center justify-center">
                    <Image
                      src={active.logo}
                      alt={active.brand || ''}
                      width={120}
                      height={40}
                      className="h-8 w-auto object-contain"
                    />
                  </div>
                )}
                <ProjectMedia item={active} />
                <div className="text-center">
                  <h4 className="text-white font-semibold mb-1">{active.title}</h4>
                  {active.caption && (
                    <p className="text-sm text-gray-400 mb-2">{active.caption}</p>
                  )}
                  {active.url && (
                    <a
                      href={active.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-purple-400 hover:text-purple-300 transition-colors"
                    >
                      View
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {count > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous project"
                onClick={() => go(-1)}
                className="absolute left-0 top-[200px] -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-black/70 border border-white/20 flex items-center justify-center text-white hover:bg-black/90 transition-colors shadow-md sm:top-[230px]"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                aria-label="Next project"
                onClick={() => go(1)}
                className="absolute right-0 top-[200px] -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-black/70 border border-white/20 flex items-center justify-center text-white hover:bg-black/90 transition-colors shadow-md sm:top-[230px]"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              <div className="flex flex-wrap justify-center gap-1.5 mt-3">
                {allVideos.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-label={`Go to project ${i + 1}`}
                    onClick={() => setIndex(i)}
                    className={`h-1.5 rounded-full transition-all ${
                      i === index ? 'w-5 bg-purple-400' : 'w-3 bg-white/20 hover:bg-white/40'
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  )
}
