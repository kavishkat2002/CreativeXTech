"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";

type SnowMode = "on" | "off";
type SnowSnapshot = SnowMode | "ssr";

interface SnowFlake {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  rotation: number;
  spin: number;
  opacity: number;
  kind: "dot" | "crystal";
  tone: "ivory" | "brass";
}

function subscribeSnowStore(callback: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }

  const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  mediaQuery.addEventListener("change", callback);

  return () => {
    mediaQuery.removeEventListener("change", callback);
  };
}

function getSnowClientSnapshot(): SnowSnapshot {
  if (typeof window === "undefined") {
    return "ssr";
  }

  return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "off" : "on";
}

function getSnowServerSnapshot(): SnowSnapshot {
  return "ssr";
}

function createFlake(index: number, width: number, height: number, scatterY: boolean): SnowFlake {
  const kind: SnowFlake["kind"] = index % 6 === 0 ? "crystal" : "dot";
  const tone: SnowFlake["tone"] = kind === "crystal" && index % 18 === 0 ? "brass" : "ivory";
  const radius = kind === "crystal" ? 3.6 + Math.random() * 2.0 : 1.5 + Math.random() * 1.9;

  return {
    x: Math.random() * width,
    y: scatterY ? Math.random() * height : -10 - Math.random() * 18,
    radius,
    speedY: 0.36 + Math.random() * 0.48,
    swayAmp: 0.22 + Math.random() * 0.45,
    swayFreq: 0.0008 + Math.random() * 0.0012,
    phase: Math.random() * Math.PI * 2,
    rotation: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.008,
    opacity: 0.55 + Math.random() * 0.33,
    kind,
    tone,
  };
}

function drawCrystal(
  ctx: CanvasRenderingContext2D,
  flake: SnowFlake,
  strokeStyle: string,
  lineWidth: number
): void {
  const r = flake.radius;
  const branchPos = r * 0.62;
  const branchLen = r * 0.35;

  ctx.save();
  ctx.translate(flake.x, flake.y);
  ctx.rotate(flake.rotation);
  ctx.strokeStyle = strokeStyle;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = "round";

  ctx.beginPath();
  for (let arm = 0; arm < 3; arm += 1) {
    const angle = (arm * Math.PI) / 3;
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);

    ctx.moveTo(-cos * r, -sin * r);
    ctx.lineTo(cos * r, sin * r);

    const perpX = -sin;
    const perpY = cos;

    for (const dir of [-1, 1] as const) {
      const tipBaseX = cos * branchPos * dir;
      const tipBaseY = sin * branchPos * dir;
      const tipOutX = cos * (branchPos + branchLen * 0.72) * dir;
      const tipOutY = sin * (branchPos + branchLen * 0.72) * dir;

      ctx.moveTo(tipBaseX, tipBaseY);
      ctx.lineTo(tipOutX + perpX * branchLen * 0.72, tipOutY + perpY * branchLen * 0.72);
      ctx.moveTo(tipBaseX, tipBaseY);
      ctx.lineTo(tipOutX - perpX * branchLen * 0.72, tipOutY - perpY * branchLen * 0.72);
    }
  }
  ctx.stroke();
  ctx.restore();
}

export function ChristmasAmbiance() {
  const pathname = usePathname();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mode = useSyncExternalStore(
    subscribeSnowStore,
    getSnowClientSnapshot,
    getSnowServerSnapshot
  );

  const shouldHide = Boolean(pathname?.startsWith("/admin") || pathname?.startsWith("/employee") || pathname?.startsWith("/store") || pathname?.startsWith("/xcard"));
  const isActive = mode === "on" && !shouldHide;

  useEffect(() => {
    if (!isActive) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const syncCanvasSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    syncCanvasSize();

    const targetCount = width >= 768 ? 38 : 20;
    const flakes: SnowFlake[] = Array.from({ length: targetCount }, (_, i) =>
      createFlake(i, width, height, true)
    );

    let rafId = 0;
    let lastTime = performance.now();
    let elapsedMs = 0;

    const handleResize = () => {
      syncCanvasSize();
      const desiredCount = width >= 768 ? 38 : 20;
      if (flakes.length < desiredCount) {
        for (let i = flakes.length; i < desiredCount; i += 1) {
          flakes.push(createFlake(i, width, height, true));
        }
      } else if (flakes.length > desiredCount) {
        flakes.length = desiredCount;
      }
    };

    const renderFrame = (now: number) => {
      if (document.hidden) {
        rafId = 0;
        return;
      }

      const deltaMs = Math.max(0, now - lastTime);
      lastTime = now;
      const dt = Math.min(deltaMs / 16.667, 2.5);
      elapsedMs += Math.min(deltaMs, 42);

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i += 1) {
        const flake = flakes[i];
        flake.y += flake.speedY * dt;
        flake.x += Math.sin(elapsedMs * flake.swayFreq + flake.phase) * flake.swayAmp * dt;
        flake.rotation += flake.spin * dt;

        if (flake.y > height + 10) {
          flake.y = -10;
          flake.x = Math.random() * width;
        } else if (flake.x < -10) {
          flake.x = width + 10;
        } else if (flake.x > width + 10) {
          flake.x = -10;
        }

        if (flake.kind === "dot") {
          ctx.beginPath();
          ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(250, 248, 243, ${flake.opacity})`;
          ctx.fill();
          ctx.lineWidth = 0.75;
          ctx.strokeStyle = `rgba(78, 72, 62, ${(flake.opacity * 0.34).toFixed(3)})`;
          ctx.stroke();
        } else {
          drawCrystal(
            ctx,
            flake,
            `rgba(78, 72, 62, ${(flake.opacity * 0.26).toFixed(3)})`,
            1.4
          );
          const foreground =
            flake.tone === "brass"
              ? `rgba(176, 146, 90, ${(flake.opacity * 0.78).toFixed(3)})`
              : `rgba(250, 248, 243, ${flake.opacity.toFixed(3)})`;
          drawCrystal(ctx, flake, foreground, 0.85);
        }
      }

      rafId = window.requestAnimationFrame(renderFrame);
    };

    const handleVisibilityChange = () => {
      if (!document.hidden && rafId === 0) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    window.addEventListener("resize", handleResize);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      ctx.clearRect(0, 0, width, height);
    };
  }, [isActive]);

  if (!isActive) {
    return null;
  }

  return (
    <canvas
      ref={canvasRef}
      className="cx-christmas-canvas"
      aria-hidden="true"
    />
  );
}
