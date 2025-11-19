"use client";

import { type CSSProperties, useMemo } from "react";

type Drop = {
  id: string;
  left: number;
  delay: number;
  duration: number;
  scale: number;
};

const DROP_COUNT = 140;

const createDropData = (): Drop[] => {
  return Array.from({ length: DROP_COUNT }, (_, index) => {
    const left = ((index * 37) % 10000) / 100;
    const delay = -(((index * 29) % 1200) / 100);
    const duration = 2.2 + (((index * 19) % 800) / 400);
    const scale = 0.45 + (((index * 41) % 400) / 1000);

    return {
      id: `drop-${index}`,
      left,
      delay,
      duration,
      scale,
    };
  });
};

const CinematicScene = () => {
  const drops = useMemo(() => createDropData(), []);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#06080f] px-6 py-10 text-white sm:px-12 md:px-16">
      <div className="mx-auto w-full max-w-4xl">
        <div className="relative aspect-[16/9] overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 via-slate-950 to-black shadow-[0_60px_120px_-40px_rgba(7,11,24,0.8)]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.1),transparent_55%),radial-gradient(circle_at_80%_10%,rgba(255,255,255,0.07),transparent_60%),radial-gradient(circle_at_50%_80%,rgba(134,79,45,0.18),transparent_55%)]" />

          <div className="absolute inset-0 bg-noise opacity-30 mix-blend-soft-light" />

          <div className="rain-layer absolute inset-0">
            {drops.map((drop, layerIndex) => (
              <span
                key={`${drop.id}-${layerIndex}`}
                className="rain-drop"
                style={
                  {
                    left: `${(drop.left + layerIndex * 7) % 100}%`,
                    animationDelay: `${drop.delay - layerIndex * 0.6}s`,
                    animationDuration: `${drop.duration + layerIndex * 0.7}s`,
                    "--drop-scale": drop.scale + layerIndex * 0.12,
                  } as CSSProperties
                }
              />
            ))}
          </div>

          <div className="absolute inset-x-0 bottom-0 h-[35%] bg-gradient-to-t from-black/90 via-black/40 to-transparent backdrop-blur-[2px]" />

          <div className="absolute inset-0 flex flex-col justify-end px-10 pb-12 text-balance text-left mix-blend-screen sm:px-14">
            <div className="max-w-xl text-sm uppercase tracking-[0.4em] text-slate-200/60">
              Warm shelter · cinematic short
            </div>
            <h1 className="mt-4 text-3xl font-light text-slate-50 sm:text-4xl">
              Ketika hujan deras membawanya pada pelukan hangat sang induk.
            </h1>
            <p className="mt-4 max-w-lg text-base text-slate-200/70 sm:text-lg">
              Slow-motion tetesan hujan menyelimuti anak kucing yang gemetar,
              hingga sentuhan penuh kasih menyulap malam menjadi damai.
            </p>
          </div>

          <div className="absolute inset-0">
            <div className="absolute left-1/2 top-1/2 h-[340px] w-[520px] -translate-x-1/2 -translate-y-1/2">
              <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_40%,rgba(254,216,177,0)_0,rgba(254,216,177,0.45)_45%,rgba(254,216,177,0)_80%)] opacity-0 animate-warmGlow delay-[3200ms]" />

              <div className="absolute -left-16 top-20 h-40 w-40 origin-bottom animate-shiver">
                <KittenFigure />
              </div>

              <div className="absolute right-6 top-4 h-64 w-64 origin-bottom animate-motherEnter">
                <MotherFigure />
              </div>
            </div>

            <div className="absolute inset-x-12 bottom-16 flex items-center justify-between text-[0.65rem] uppercase tracking-[0.6em] text-slate-300/60 sm:text-xs">
              <span className="animate-softBlink delay-[2000ms]">
                Scene 01 — Rain Shelter
              </span>
              <span className="animate-softBlink delay-[3600ms]">
                48fps · Close-up
              </span>
            </div>
          </div>

          <div className="absolute inset-x-12 bottom-0 pb-7 text-sm text-slate-200/70 sm:pb-8 sm:text-base">
            <div className="flex items-center gap-2">
              <span className="h-[1px] w-20 bg-gradient-to-r from-transparent via-slate-500/60 to-transparent" />
              <span className="font-light uppercase tracking-[0.35em] text-slate-200/60">
                Emotional Close-up
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const KittenFigure = () => (
  <svg
    viewBox="0 0 220 220"
    className="drop-shadow-[0_14px_28px_rgba(6,8,15,0.4)]"
    fill="none"
  >
    <defs>
      <linearGradient id="kitten-fur" x1="20" y1="40" x2="180" y2="180">
        <stop offset="0%" stopColor="#f2d9c9" />
        <stop offset="60%" stopColor="#caa28d" />
        <stop offset="100%" stopColor="#a8816a" />
      </linearGradient>
      <linearGradient id="kitten-shadow" x1="60" y1="80" x2="160" y2="200">
        <stop offset="0%" stopColor="#3d2c28" stopOpacity="0.75" />
        <stop offset="100%" stopColor="#1f1512" stopOpacity="0" />
      </linearGradient>
    </defs>
    <g>
      <ellipse
        cx="112"
        cy="196"
        rx="60"
        ry="18"
        fill="url(#kitten-shadow)"
        opacity="0.35"
      />
      <path
        d="M54 84c-8-24 16-46 38-42 18-34 68-16 68 18 20 8 28 60-10 78-18 28-70 24-90-4-18-26-8-44-6-50z"
        fill="url(#kitten-fur)"
      />
      <path
        d="M132 70c4-6 18-10 26-4 10 6 9 20-3 24"
        stroke="#2d1f1b"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M86 70c-6-8-22-12-30-4-10 8-6 24 6 26"
        stroke="#2d1f1b"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M94 120c6 6 24 6 30 0"
        stroke="#1c120e"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <circle cx="84" cy="110" r="12" fill="#251612" />
      <circle cx="138" cy="110" r="12" fill="#251612" />
      <circle cx="82" cy="106" r="4" fill="#f9f8f6" opacity="0.8" />
      <circle cx="136" cy="106" r="4" fill="#f9f8f6" opacity="0.8" />
      <path
        d="M80 156c10 10 38 12 48 2"
        stroke="#3b2a25"
        strokeWidth="8"
        strokeLinecap="round"
      />
      <path
        d="M60 158c-6 10-10 26 2 32 12 6 28-4 36-12"
        fill="#d7b49d"
        opacity="0.7"
      />
    </g>
  </svg>
);

const MotherFigure = () => (
  <svg
    viewBox="0 0 320 320"
    className="drop-shadow-[0_18px_48px_rgba(6,8,15,0.6)]"
    fill="none"
  >
    <defs>
      <linearGradient id="mother-fur" x1="40" y1="60" x2="260" y2="260">
        <stop offset="0%" stopColor="#f5ceb4" />
        <stop offset="65%" stopColor="#c28c63" />
        <stop offset="100%" stopColor="#7b4a2a" />
      </linearGradient>
      <linearGradient id="mother-shadow" x1="80" y1="120" x2="260" y2="300">
        <stop offset="0%" stopColor="#2b1c15" stopOpacity="0.7" />
        <stop offset="100%" stopColor="#120804" stopOpacity="0" />
      </linearGradient>
    </defs>
    <g>
      <ellipse
        cx="172"
        cy="288"
        rx="94"
        ry="26"
        fill="url(#mother-shadow)"
        opacity="0.4"
      />
      <path
        d="M76 128c-12-38 28-78 70-62 24-46 96-24 102 34 28 14 50 102-20 140-24 44-110 40-144-10-26-38-12-78-8-102z"
        fill="url(#mother-fur)"
      />
      <path
        d="M182 120c6-10 26-18 38-8 14 10 12 32-4 38"
        stroke="#2d1f1b"
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M128 120c-8-10-26-16-40-8-16 10-10 36 8 40"
        stroke="#2d1f1b"
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="136" cy="172" r="16" fill="#20110d" />
      <circle cx="208" cy="172" r="16" fill="#20110d" />
      <circle cx="134" cy="166" r="6" fill="#f9f8f6" opacity="0.8" />
      <circle cx="206" cy="166" r="6" fill="#f9f8f6" opacity="0.8" />
      <path
        d="M138 216c18 12 54 14 74-2"
        stroke="#341c10"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path
        d="M90 226c-8 16-8 42 12 52 24 12 54-8 68-24"
        fill="#d7a27c"
        opacity="0.6"
      />
    </g>
  </svg>
);

export default CinematicScene;
