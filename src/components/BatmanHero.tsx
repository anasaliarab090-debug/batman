import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { motion } from 'motion/react';
import { PageId } from '../types';

const TITLE_ARTWORK_SRC = '/assets/batman_title.png';
const MATTE_ATLAS_SRC = '/assets/batman_matte_atlas.jpg';
const BACKGROUND_VIDEO_SRC =
  'https://res.cloudinary.com/axwat6wb/video/upload/v1796571225/715472825_1796549140959562.mp4';

const VIDEO_WIDTH = 640;
const VIDEO_HEIGHT = 360;
const TILE_WIDTH = 240;
const TILE_HEIGHT = 135;
const ATLAS_COLS = 14;
const TOTAL_FRAMES = 192;

interface BatmanHeroProps {
  onNavigate: (page: PageId) => void;
  onScrollToDetails: () => void;
}

export function BatmanHero({ onNavigate, onScrollToDetails }: BatmanHeroProps) {
  const [titleError, setTitleError] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [atlasReady, setAtlasReady] = useState(false);

  const containerRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const fgCanvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    const fgCanvas = fgCanvasRef.current;
    const container = containerRef.current;
    if (!video || !fgCanvas || !container) return;

    let cancelled = false;
    let rafId = 0;
    let vfcId = 0;

    let alphaAtlas: HTMLCanvasElement | null = null;
    const workCanvas = document.createElement('canvas');
    workCanvas.width = VIDEO_WIDTH;
    workCanvas.height = VIDEO_HEIGHT;
    const workCtx = workCanvas.getContext('2d');

    const syncCanvasSize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.max(1, Math.round(rect.width * dpr));
      const targetH = Math.max(1, Math.round(rect.height * dpr));
      if (fgCanvas.width !== targetW || fgCanvas.height !== targetH) {
        fgCanvas.width = targetW;
        fgCanvas.height = targetH;
      }
    };

    const renderComposite = () => {
      if (cancelled) return;
      const fgCtx = fgCanvas.getContext('2d');
      if (fgCtx && workCtx && alphaAtlas && video.readyState >= 2) {
        const duration = video.duration && Number.isFinite(video.duration) ? video.duration : 8.043;
        const progress = (((video.currentTime % duration) + duration) % duration) / duration;
        const frameIdx = Math.min(
          TOTAL_FRAMES - 1,
          Math.max(0, Math.floor(progress * TOTAL_FRAMES))
        );
        const col = frameIdx % ATLAS_COLS;
        const row = Math.floor(frameIdx / ATLAS_COLS);

        workCtx.globalCompositeOperation = 'source-over';
        workCtx.clearRect(0, 0, VIDEO_WIDTH, VIDEO_HEIGHT);
        workCtx.imageSmoothingEnabled = true;
        workCtx.imageSmoothingQuality = 'high';
        workCtx.drawImage(
          alphaAtlas,
          col * TILE_WIDTH,
          row * TILE_HEIGHT,
          TILE_WIDTH,
          TILE_HEIGHT,
          0,
          0,
          VIDEO_WIDTH,
          VIDEO_HEIGHT
        );

        workCtx.globalCompositeOperation = 'source-in';
        workCtx.drawImage(video, 0, 0, VIDEO_WIDTH, VIDEO_HEIGHT);
        workCtx.globalCompositeOperation = 'source-over';

        const cw = fgCanvas.width;
        const ch = fgCanvas.height;
        const vw = video.videoWidth || VIDEO_WIDTH;
        const vh = video.videoHeight || VIDEO_HEIGHT;
        const scale = Math.max(cw / vw, ch / vh);
        const drawW = vw * scale;
        const drawH = vh * scale;
        const offsetX = (cw - drawW) / 2;
        const offsetY = (ch - drawH) / 2;

        fgCtx.clearRect(0, 0, cw, ch);
        fgCtx.imageSmoothingEnabled = true;
        fgCtx.imageSmoothingQuality = 'high';
        fgCtx.drawImage(workCanvas, offsetX, offsetY, drawW, drawH);
      }
    };

    const atlasImg = new Image();
    atlasImg.src = MATTE_ATLAS_SRC;
    atlasImg.onload = () => {
      if (cancelled) return;
      const c = document.createElement('canvas');
      c.width = atlasImg.naturalWidth;
      c.height = atlasImg.naturalHeight;
      const ctx = c.getContext('2d', { willReadFrequently: true });
      if (!ctx) return;
      ctx.drawImage(atlasImg, 0, 0);
      const imgData = ctx.getImageData(0, 0, c.width, c.height);
      const data = imgData.data;
      for (let i = 0; i < data.length; i += 4) {
        const lum = data[i];
        const alpha = lum <= 24 ? 0 : lum >= 225 ? 255 : Math.round(((lum - 24) / 201) * 255);
        data[i] = 255;
        data[i + 1] = 255;
        data[i + 2] = 255;
        data[i + 3] = alpha;
      }
      ctx.putImageData(imgData, 0, 0);
      alphaAtlas = c;
      setAtlasReady(true);
      renderComposite();
    };
    atlasImg.onerror = () => {
      if (!cancelled) setAtlasReady(true);
    };

    syncCanvasSize();
    const resizeObserver = new ResizeObserver(syncCanvasSize);
    resizeObserver.observe(container);

    const hasRVFC = 'requestVideoFrameCallback' in HTMLVideoElement.prototype;

    const onVideoFrame = () => {
      if (cancelled) return;
      renderComposite();
      if (hasRVFC) {
        vfcId = (
          video as HTMLVideoElement & {
            requestVideoFrameCallback: (cb: () => void) => number;
          }
        ).requestVideoFrameCallback(onVideoFrame);
      }
    };

    const onAnimationFrame = () => {
      if (cancelled) return;
      renderComposite();
      rafId = requestAnimationFrame(onAnimationFrame);
    };

    if (hasRVFC) {
      vfcId = (
        video as HTMLVideoElement & {
          requestVideoFrameCallback: (cb: () => void) => number;
        }
      ).requestVideoFrameCallback(onVideoFrame);
    } else {
      rafId = requestAnimationFrame(onAnimationFrame);
    }

    video.addEventListener('loadeddata', renderComposite);

    return () => {
      cancelled = true;
      resizeObserver.disconnect();
      video.removeEventListener('loadeddata', renderComposite);
      if (rafId) cancelAnimationFrame(rafId);
      if (vfcId && hasRVFC && 'cancelVideoFrameCallback' in video) {
        (
          video as HTMLVideoElement & {
            cancelVideoFrameCallback: (id: number) => void;
          }
        ).cancelVideoFrameCallback(vfcId);
      }
    };
  }, []);

  return (
    <section
      ref={containerRef}
      aria-label="The Batman Hero"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-black pt-16 select-none"
    >
      {/* Layer 1: Dark Cinematic Background Video (looped, muted) */}
      {!videoError && (
        <video
          ref={videoRef}
          src={BACKGROUND_VIDEO_SRC}
          autoPlay
          loop
          muted
          playsInline
          crossOrigin="anonymous"
          preload="auto"
          aria-hidden="true"
          onError={() => setVideoError(true)}
          className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover"
        />
      )}

      <h1 className="sr-only">
        The Batman — The Vigilante of Gotham, Coming Soon or Only in Theaters
      </h1>

      {/* Layer 2: Transparent Red "THE BATMAN" Typography behind Batman */}
      <motion.div
        initial={{ opacity: 0, scale: 0.985 }}
        animate={{ opacity: atlasReady || videoError ? 1 : 0, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none relative z-10 flex w-full -translate-y-[5%] items-center justify-center px-4"
      >
        {!titleError ? (
          <div className="relative flex aspect-[980/430] w-[92vw] max-w-[min(1120px,138vh)] items-center justify-center">
            <img
              src={TITLE_ARTWORK_SRC}
              alt="The Batman crimson distressed title lockup with bat silhouette and DC emblem"
              referrerPolicy="no-referrer"
              onError={() => setTitleError(true)}
              draggable={false}
              className="h-full w-full object-contain drop-shadow-[0_12px_32px_rgba(0,0,0,0.65)]"
            />
          </div>
        ) : (
          <div
            aria-hidden="true"
            className="flex flex-col items-center justify-center py-16 text-center"
          >
            <span className="font-condensed text-2xl font-bold tracking-[0.06em] text-[#c21210] uppercase sm:text-4xl">
              THE
            </span>
            <span className="font-condensed text-[5.5rem] leading-[0.86] font-bold tracking-[-0.02em] text-[#b8110f] uppercase sm:text-[9rem] md:text-[12rem]">
              BATMAN
            </span>
          </div>
        )}
      </motion.div>

      {/* Layer 3: Foreground Batman Compositing Layer */}
      {!videoError && (
        <canvas
          ref={fgCanvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 h-full w-full"
        />
      )}

      {/* Subtle Bottom Edge Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[25] h-44 bg-gradient-to-t from-black/55 via-black/20 to-transparent"
      />

      {/* Layer 4: Bottom-Left Theatrical Billing Block */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-auto absolute bottom-6 left-5 z-30 sm:bottom-8 sm:left-8 md:bottom-10 md:left-11"
      >
        <p className="font-condensed text-[clamp(1.05rem,1.82vw,1.65rem)] leading-[1.06] font-medium tracking-[0.045em] text-[#c72926] uppercase">
          THE VIGILANTE OF GOTHAM
        </p>
        <p className="font-condensed mt-0.5 flex flex-wrap items-baseline gap-x-1.5 leading-[1.05] font-normal uppercase">
          <span className="text-[clamp(0.92rem,1.55vw,1.42rem)] tracking-[0.035em] text-zinc-300">
            COMING SOON
          </span>
          <span className="text-[clamp(0.55rem,0.85vw,0.78rem)] tracking-[0.04em] text-zinc-400">
            OR
          </span>
          <span className="text-[clamp(0.72rem,1.18vw,1.08rem)] tracking-[0.04em] text-zinc-300">
            ONLY IN THEATERS
          </span>
        </p>
      </motion.div>

      {/* Layer 4 Right: Translucent Hero Actions */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="absolute right-5 bottom-6 z-30 flex items-center gap-3 sm:right-8 sm:bottom-8 md:right-11 md:bottom-10"
      >
        <button
          type="button"
          onClick={onScrollToDetails}
          className="hidden cursor-pointer items-center gap-1.5 rounded-md border border-white/20 bg-white/[0.04] px-4 py-2.5 text-sm font-medium whitespace-nowrap text-zinc-200 backdrop-blur-md transition-colors duration-150 hover:border-white/35 hover:bg-white/[0.08] hover:text-white sm:inline-flex"
        >
          <span>Explore Details</span>
          <ChevronDown className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => onNavigate('get-started')}
          className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-[#e04843]/45 bg-[#b32320]/70 px-5 py-2.5 text-sm font-medium whitespace-nowrap text-white backdrop-blur-md transition-colors duration-150 hover:bg-[#cc2925]/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c82622]"
        >
          <span>Get Started</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </motion.div>
    </section>
  );
}
