import React, { useEffect, useRef, useState, useCallback } from 'react';

// Import all 126 frames using Vite's eager glob import
const frameModules = import.meta.glob<{ default: string }>('../assets/frames/frame_*.jpg', {
  eager: true,
});

// Sort frames numerically (frame_001.jpg -> frame_126.jpg)
const frameUrls: string[] = Object.entries(frameModules)
  .sort(([pathA], [pathB]) => {
    const numA = parseInt(pathA.match(/frame_(\d+)\.jpg/)?.[1] || '0', 10);
    const numB = parseInt(pathB.match(/frame_(\d+)\.jpg/)?.[1] || '0', 10);
    return numA - numB;
  })
  .map(([_, mod]) => mod.default);

interface ScrollCanvasProps {
  containerRef: React.RefObject<HTMLElement | null>;
}

export const ScrollCanvas: React.FC<ScrollCanvasProps> = ({ containerRef }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesCache = useRef<(HTMLImageElement | null)[]>(new Array(frameUrls.length).fill(null));
  const isLoadedMap = useRef<boolean[]>(new Array(frameUrls.length).fill(false));
  
  // Animation state references
  const targetFrameRef = useRef<number>(0);
  const currentFrameRef = useRef<number>(0);
  const rafIdRef = useRef<number | null>(null);
  const lastDrawnFrameRef = useRef<number>(-1);
  const [firstFrameReady, setFirstFrameReady] = useState(false);

  // Check user preference for reduced motion
  const prefersReducedMotion = useRef<boolean>(
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  // Draw a specific frame onto the canvas with cover sizing
  const drawFrame = useCallback((frameIdx: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    // Clamp index
    const clampedIndex = Math.max(0, Math.min(frameUrls.length - 1, Math.round(frameIdx)));

    // Find the closest loaded frame if current frame is not yet fully loaded
    let imgToDraw = imagesCache.current[clampedIndex];
    if (!imgToDraw || !isLoadedMap.current[clampedIndex]) {
      // Search outward for closest available frame
      for (let offset = 1; offset < frameUrls.length; offset++) {
        const lower = clampedIndex - offset;
        const upper = clampedIndex + offset;
        if (lower >= 0 && imagesCache.current[lower] && isLoadedMap.current[lower]) {
          imgToDraw = imagesCache.current[lower];
          break;
        }
        if (upper < frameUrls.length && imagesCache.current[upper] && isLoadedMap.current[upper]) {
          imgToDraw = imagesCache.current[upper];
          break;
        }
      }
    }

    if (!imgToDraw || !imgToDraw.complete || imgToDraw.naturalWidth === 0) return;

    const cWidth = canvas.width;
    const cHeight = canvas.height;

    // Cover aspect-ratio math
    const imgWidth = imgToDraw.naturalWidth;
    const imgHeight = imgToDraw.naturalWidth ? imgToDraw.naturalHeight : 1;
    const hRatio = cWidth / imgWidth;
    const vRatio = cHeight / imgHeight;
    const ratio = Math.max(hRatio, vRatio);

    const renderWidth = imgWidth * ratio;
    const renderHeight = imgHeight * ratio;
    const renderX = (cWidth - renderWidth) / 2;
    // Align vertical focus to center-bottom of character action
    const renderY = (cHeight - renderHeight) * 0.58;

    // Clear and draw frame seamlessly
    ctx.fillStyle = '#050608';
    ctx.fillRect(0, 0, cWidth, cHeight);
    ctx.drawImage(imgToDraw, renderX, renderY, renderWidth, renderHeight);

    lastDrawnFrameRef.current = clampedIndex;
  }, []);

  // Canvas resize and retina DPR setup
  const updateCanvasDimensions = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const displayWidth = window.innerWidth;
    const displayHeight = window.innerHeight;

    if (canvas.width !== displayWidth * dpr || canvas.height !== displayHeight * dpr) {
      canvas.width = Math.round(displayWidth * dpr);
      canvas.height = Math.round(displayHeight * dpr);
      canvas.style.width = `${displayWidth}px`;
      canvas.style.height = `${displayHeight}px`;

      // Redraw immediately after resize
      drawFrame(currentFrameRef.current);
    }
  }, [drawFrame]);

  // Recalculate target frame based on container scroll progress
  const updateScrollProgress = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const scrollableDistance = container.offsetHeight - window.innerHeight;

    if (scrollableDistance <= 0) {
      targetFrameRef.current = 0;
      return;
    }

    // Exact requested pattern:
    const progress = Math.min(Math.max(-rect.top / scrollableDistance, 0), 1);
    targetFrameRef.current = progress * (frameUrls.length - 1);
  }, [containerRef]);

  // Progressive image preloading strategy
  useEffect(() => {
    if (frameUrls.length === 0) return;

    // Helper to load a single frame
    const loadSingleFrame = (index: number): Promise<void> => {
      return new Promise((resolve) => {
        if (imagesCache.current[index] && isLoadedMap.current[index]) {
          resolve();
          return;
        }

        const img = new Image();
        img.src = frameUrls[index];
        img.onload = () => {
          imagesCache.current[index] = img;
          isLoadedMap.current[index] = true;
          if (index === 0) {
            setFirstFrameReady(true);
            drawFrame(0);
          }
          resolve();
        };
        img.onerror = () => {
          resolve();
        };
      });
    };

    // Stage 1: Critical initial frames (0, 1, 2, 3)
    Promise.all([0, 1, 2, 3].map(loadSingleFrame)).then(() => {
      // Stage 2: Stride keyframes (every 6th frame) for responsive scrub preview
      const keyframeIndices: number[] = [];
      for (let i = 4; i < frameUrls.length; i += 6) {
        keyframeIndices.push(i);
      }

      Promise.all(keyframeIndices.map(loadSingleFrame)).then(() => {
        // Stage 3: Remaining frames in gentle progressive chunks
        let currentIndex = 0;
        const loadRemainingBatch = () => {
          if (currentIndex >= frameUrls.length) return;
          const nextBatch: Promise<void>[] = [];
          for (let b = 0; b < 8 && currentIndex < frameUrls.length; b++, currentIndex++) {
            if (!isLoadedMap.current[currentIndex]) {
              nextBatch.push(loadSingleFrame(currentIndex));
            }
          }
          Promise.all(nextBatch).then(() => {
            if (currentIndex < frameUrls.length) {
              if ('requestIdleCallback' in window) {
                (window as unknown as { requestIdleCallback: (cb: () => void) => void }).requestIdleCallback(loadRemainingBatch);
              } else {
                setTimeout(loadRemainingBatch, 16);
              }
            }
          });
        };
        loadRemainingBatch();
      });
    });
  }, [drawFrame]);

  // Persistent animation loop with smooth lerp interpolation
  useEffect(() => {
    const renderLoop = () => {
      const target = targetFrameRef.current;
      let current = currentFrameRef.current;

      if (prefersReducedMotion.current) {
        current = target;
      } else {
        const diff = target - current;
        // Apple-style smooth ease: 0.14 lerp factor
        if (Math.abs(diff) > 0.001) {
          current += diff * 0.14;
        } else {
          current = target;
        }
      }

      currentFrameRef.current = current;

      // Only invoke draw if the discrete integer frame changed or on initial render
      const frameToDraw = Math.round(current);
      if (frameToDraw !== lastDrawnFrameRef.current || !firstFrameReady) {
        drawFrame(current);
      }

      rafIdRef.current = requestAnimationFrame(renderLoop);
    };

    rafIdRef.current = requestAnimationFrame(renderLoop);

    return () => {
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, [drawFrame, firstFrameReady]);

  // Window listeners for scroll, resize, and motion preferences
  useEffect(() => {
    updateCanvasDimensions();
    updateScrollProgress();

    const handleScroll = () => {
      updateScrollProgress();
    };

    const handleResize = () => {
      updateCanvasDimensions();
      updateScrollProgress();
    };

    const motionMediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleMotionChange = (e: MediaQueryListEvent) => {
      prefersReducedMotion.current = e.matches;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);
    motionMediaQuery.addEventListener('change', handleMotionChange);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      motionMediaQuery.removeEventListener('change', handleMotionChange);
    };
  }, [updateCanvasDimensions, updateScrollProgress]);

  return (
    <canvas
      ref={canvasRef}
      className="scroll-animation-canvas"
      aria-hidden="true"
    />
  );
};
