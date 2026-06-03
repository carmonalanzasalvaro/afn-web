"use client";

import { useRef, useEffect, useState } from "react";
import { m, useScroll, useTransform } from "motion/react";

interface VideoAnimationSectionProps {
  locale: "es" | "en";
}

function extractVideoFrames(videoSrc: string): Promise<ImageBitmap[]> {
  return new Promise((resolve, reject) => {
    const video = document.createElement("video");
    video.src = videoSrc;
    video.muted = true;
    video.playsInline = true;
    video.preload = "auto";
    video.crossOrigin = "anonymous";

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) {
      reject(new Error("Canvas context unavailable"));
      return;
    }

    const frames: ImageBitmap[] = [];
    let finished = false;

    const cleanup = () => {
      video.pause();
      video.src = "";
      video.load();
    };

    const processFrame = async () => {
      if (finished || video.ended || video.currentTime >= 4.2) {
        finished = true;
        cleanup();
        resolve(frames);
        return;
      }

      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

      try {
        const bitmap = await createImageBitmap(canvas);
        frames.push(bitmap);
      } catch {
      }

      const rvfc = (video as HTMLVideoElement & { requestVideoFrameCallback?: (cb: () => void) => number }).requestVideoFrameCallback;
      if (rvfc) {
        rvfc.call(video, processFrame);
      } else {
        requestAnimationFrame(processFrame);
      }
    };

    video.addEventListener("loadedmetadata", () => {
      const targetWidth = Math.min(video.videoWidth || 1920, 1920);
      const targetHeight = Math.min(video.videoHeight || 1080, 1080);
      canvas.width = targetWidth;
      canvas.height = targetHeight;

      video.playbackRate = 4;
      video.play().catch(reject);

      const rvfc = (video as HTMLVideoElement & { requestVideoFrameCallback?: (cb: () => void) => number }).requestVideoFrameCallback;
      if (rvfc) {
        rvfc.call(video, processFrame);
      } else {
        requestAnimationFrame(processFrame);
      }
    }, { once: true });

    video.addEventListener("error", () => reject(new Error("Video load failed")), { once: true });

    setTimeout(() => {
      if (!finished) {
        finished = true;
        cleanup();
        if (frames.length > 0) {
          resolve(frames);
        } else {
          reject(new Error("Extraction timeout"));
        }
      }
    }, 60000);
  });
}

export function VideoAnimationSection({ locale }: VideoAnimationSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [frames, setFrames] = useState<ImageBitmap[]>([]);
  const [extracting, setExtracting] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const targetFrameRef = useRef(0);
  const currentFrameRef = useRef(0);
  const rafRef = useRef(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const blackOverlayOpacity = useTransform(scrollYProgress, [0.85, 1], [0, 1]);

  useEffect(() => {
    let cancelled = false;

    extractVideoFrames("/videos/laptop-closed-open-overshoot-black.mp4")
      .then((extractedFrames) => {
        if (!cancelled) {
          setFrames(extractedFrames);
          setExtracting(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          console.error("Frame extraction failed:", err);
          setError("Failed to load video");
          setExtracting(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (frames.length === 0) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.floor(rect.width * dpr);
      canvas.height = Math.floor(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const unsubscribe = scrollYProgress.on("change", (progress) => {
      targetFrameRef.current = Math.min(
        frames.length - 1,
        Math.max(0, progress * (frames.length - 1))
      );
    });

    const lerpFactor = 0.25;
    const threshold = 0.01;

    const render = () => {
      const curr = currentFrameRef.current;
      const target = targetFrameRef.current;
      const diff = target - curr;

      if (Math.abs(diff) > threshold) {
        currentFrameRef.current = curr + diff * lerpFactor;
      } else {
        currentFrameRef.current = target;
      }

      const frameIndex = Math.round(currentFrameRef.current);
      const bitmap = frames[frameIndex];

      if (bitmap) {
        const rect = canvas.getBoundingClientRect();
        const canvasAspect = rect.width / rect.height;
        const frameAspect = bitmap.width / bitmap.height;

        let drawWidth = rect.width;
        let drawHeight = rect.height;
        let offsetX = 0;
        let offsetY = 0;

        if (canvasAspect > frameAspect) {
          drawHeight = rect.width / frameAspect;
          offsetY = (rect.height - drawHeight) / 2;
        } else {
          drawWidth = rect.height * frameAspect;
          offsetX = (rect.width - drawWidth) / 2;
        }

        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(bitmap, offsetX, offsetY, drawWidth, drawHeight);
      }

      rafRef.current = requestAnimationFrame(render);
    };

    rafRef.current = requestAnimationFrame(render);

    return () => {
      unsubscribe();
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
    };
  }, [frames, scrollYProgress]);

  return (
    <section ref={containerRef} data-section="scroll-video" className="relative">
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-black"
      >
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full"
          style={{ opacity: extracting ? 0 : 1, transition: 'opacity 0.3s' }}
        />

        <m.div
          className="absolute inset-0 bg-black"
          style={{ opacity: blackOverlayOpacity }}
        />

        {extracting && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black gap-4">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-[var(--accent)] border-t-transparent" />
            <p className="font-mono text-xs uppercase tracking-wider text-white/60">
              {locale === "es" ? "Cargando..." : "Loading..."}
            </p>
          </div>
        )}

        {error && (
          <div className="absolute inset-0 z-20 flex items-center justify-center bg-black">
            <p className="text-white/60">{error}</p>
          </div>
        )}
      </div>

      <div className="h-[300vh]" />
    </section>
  );
}
