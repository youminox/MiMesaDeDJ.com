"use client";

import { useEffect, useRef } from "react";

/**
 * Exact 361-frame sky hex palette from the Ravel rebuild specification
 * (6 hex digits per frame, frame 0..360) used for seamless non-cropped mobile sky continuity.
 */
const SKY_HEX_361 =
  "e4d9d4e4d9d4e5d9d4e5d9d4e5dad4e5dad4e5dad5e6dad5e6dad5e6dad5e6dad5e6dad5e6dad5e6dbd5e6dbd5e6dbd5e6dbd5e6dbd5e6dbd5e6dad5e6dad5e6dad5e6dad5e6dad5e6dad5e6dad4e6dad4e6dad4e6dad4e6dad4e6dad4e6dad4e5d9d4e5d9d4e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d7d2e4d7d1e4d7d1e4d7d1e4d7d1e3d7d1e3d7d1e3d7d1e3d6d1e3d6d0e3d6d0e3d6d0e2d5d0e2d5cfe2d4cfe2d4cfe2d4cee1d3cee1d3cee1d2cee1d2cee1d2cde0d1cde0d1cde0d1cde0d1cde0d1cde0d1cde1d1cde1d1cde1d1cde1d1cde1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d0cde2d0cde1d0cde1d0cde1cfcce0cfcce0cfcbdfcecbdfcecadfcdcadecdc9deccc8deccc8deccc7decbc7dfcbc7dfcbc6e0cbc6e1cbc5e2cbc5e3cbc5e4ccc4e5ccc4e6ccc4e7cdc4e8cdc4e9cdc4eacec4eacec4eacec4ebcec4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebd0c4ecd0c4ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ebd0c4ebcfc4ebcfc4ebcfc4eacec3eacec3eacec3e9cdc2e9cdc2e9cdc1e8ccc1e8ccc1e7cbc0e7cabfe6c9bee3c6bbdcc0b7d2b7b1c5adacb9a3a6ad9aa1a3919d9889998c819580799174718e69698b6064895d62895f658a666b8d7072907b7a938481968d8897968e99a1949aac9b9cb7a29ec2a8a0caaea2cfb1a3d2b3a4d3b4a4d4b5a4d4b4a4d3b4a4d3b4a4d2b3a3d1b3a3cfb2a2ceb0a1ccaf9fcbae9ecaad9dcaac9dc9ac9dc9ac9dc9ad9dcaad9ecaae9fcbafa0cbb0a1ccb1a2ccb2a3cdb2a4cdb3a4cdb3a5cdb4a6cdb4a6cdb4a6cdb4a6cdb4a7ccb4a7ccb3a6cbb3a6cbb3a6cab2a6cab2a6c9b2a6c9b1a5c8b1a5c7b0a5c6b0a5c5afa4c4afa4c3aea4c2aea4c2ada4c1ada5c1aea6c1aea6c1afa7c1afa9c2b0aac3b2abc4b3adc5b5afc7b7b1c9b9b3cbbbb5cdbdb7cfbfb9d1c1bad3c3bcd5c5bed7c6c0d8c8c1dacac3dbcbc4ddcdc5decec7dfcfc8e0d0c9e1d1cae2d2cbe3d2cbe3d3cce4d4cce4d4cde5d4cde5d5cee5d5cee6d5cee6d6cee6d6cfe6d6cfe6d6cfe6d6cfe7d6cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cf";

const TIME_CURVE: [number, number][] = [
  [0, 0],
  [0.5, 0.9],
  [1.4, 4.75],
  [2.1, 5.2],
  [2.9, 6.95],
  [3.6, 7.9],
  [4.2, 10.7],
  [4.6, 11.25],
  [5.25, 14.2],
  [6, 15],
];

const ZOOM_CURVE: [number, number][] = [
  [0, 0.62],
  [8.6, 0.62],
  [10.2, 0.3],
  [11.4, 0.3],
  [13.6, 0.7],
  [15, 0.7],
];

const PAN_CURVE: [number, number][] = [
  [0, 0.6],
  [2, 0.58],
  [4.2, 0.4],
  [5.6, 0.36],
  [7, 0.66],
  [8.6, 0.68],
  [10.2, 0.56],
  [11.4, 0.56],
  [13.6, 0.5],
  [15, 0.5],
];

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

function seg(s: number, a: number, b: number): number {
  if (b === a) return s >= b ? 1 : 0;
  return clamp((s - a) / (b - a), 0, 1);
}

function easeOutCubic(k: number): number {
  const r = 1 - k;
  return 1 - r * r * r;
}

function makeMonotoneHermite(pts: [number, number][]) {
  const n = pts.length;
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const d: number[] = [];
  for (let i = 0; i < n - 1; i++) {
    d.push((ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i]));
  }
  const m: number[] = new Array(n).fill(0);
  m[0] = d[0];
  m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i++) {
    if (d[i - 1] * d[i] <= 0) {
      m[i] = 0;
    } else {
      m[i] = (2 * d[i - 1] * d[i]) / (d[i - 1] + d[i]);
    }
  }

  return (x: number): number => {
    if (x <= xs[0]) return ys[0];
    if (x >= xs[n - 1]) return ys[n - 1];
    let i = 0;
    while (i < n - 2 && x > xs[i + 1]) i++;
    const h = xs[i + 1] - xs[i];
    const t = (x - xs[i]) / h;
    const t2 = t * t;
    const t3 = t2 * t;
    const h00 = 2 * t3 - 3 * t2 + 1;
    const h10 = t3 - 2 * t2 + t;
    const h01 = -2 * t3 + 3 * t2;
    const h11 = t3 - t2;
    return h00 * ys[i] + h10 * h * m[i] + h01 * ys[i + 1] + h11 * h * m[i + 1];
  };
}

const evalFilmTime = makeMonotoneHermite(TIME_CURVE);
const evalZoom = makeMonotoneHermite(ZOOM_CURVE);
const evalPan = makeMonotoneHermite(PAN_CURVE);

function getSkyColor(frameIdx: number): string {
  const idx = clamp(Math.round(frameIdx), 0, 360);
  return `#${SKY_HEX_361.slice(idx * 6, idx * 6 + 6)}`;
}

/**
 * Draws a single 16:9 frame (1600x900 virtual coordinates) of the DJ booth scroll film
 * matching Ravel's 5-act tactile narrative:
 * 0-3.5s: Cream rotary jog-wheel hills & red cue puck trailing one red XLR cable
 * 3.5-6.2s: Cobalt blue wave of audio spectrum & performance pads ("Control.")
 * 6.2-9.2s: Ochre acoustic speaker cones & turntable strobe dunes ("Pegada.")
 * 9.2-12.2s: Rapid pull-back revealing the brushed-metal faceplate ("Espera.")
 * 12.2-15.0s: Full warm studio DJ booth reveal with decks, mixer, headphones & monitors ("Tu cabina.")
 */
function renderDjSceneToVirtual(ctx: CanvasRenderingContext2D, t: number) {
  const W = 1600;
  const H = 900;
  const frameIdx = clamp(Math.round(t * 24), 0, 360);
  const sky = getSkyColor(frameIdx);

  // Sky / studio backdrop
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Phase weights
  const pCobalt = seg(t, 2.2, 4.9) * (1 - seg(t, 5.8, 7.6));
  const pOchre = seg(t, 5.4, 7.2) * (1 - seg(t, 8.6, 10.6));
  const pPullback = seg(t, 8.2, 11.4);
  const pBooth = seg(t, 11.1, 14.3);

  // 1. Cream cable-knit / rotary jog-wheel hills (0..5s)
  const hillsAlpha = 1 - seg(t, 4.6, 7.0) * 0.85;
  if (hillsAlpha > 0.02 && pBooth < 0.95) {
    ctx.save();
    ctx.globalAlpha = hillsAlpha * (1 - pBooth * 0.85);
    const shiftX = -t * 140;

    // Back hill with subtle rotary grooves
    ctx.fillStyle = "#dfd2c9";
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 24) {
      const y = 510 + Math.sin((x - shiftX * 0.35) * 0.0045) * 65 + Math.cos(x * 0.009) * 28;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

    // Tactile jog wheel ridges carved into the foreground cream terrain
    ctx.fillStyle = "#f2e7df";
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 20) {
      const y = 620 + Math.sin((x - shiftX * 0.65) * 0.0055 + 1.1) * 78;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

    // Subtle concentric vinyl/jog grooves on hills
    ctx.strokeStyle = "rgba(16, 13, 12, 0.09)";
    ctx.lineWidth = 2;
    for (let r = 1; r <= 7; r++) {
      ctx.beginPath();
      ctx.arc(1180 + shiftX * 0.28, 760, 120 + r * 36, Math.PI, Math.PI * 2);
      ctx.stroke();
    }

    // Minimalist tactile pitch-fader markers on left slope
    for (let i = 0; i < 8; i++) {
      const fy = 610 + i * 28;
      ctx.fillStyle = "rgba(16, 13, 12, 0.14)";
      ctx.fillRect(180 + shiftX * 0.25, fy, 42, 4);
    }
    ctx.restore();
  }

  // 2. Cobalt Wave Beat: Deep Cobalt (#0a2a9c) waveform & performance pads (2.2..7.6s)
  if (pCobalt > 0.01) {
    ctx.save();
    ctx.globalAlpha = pCobalt;
    const waveX = (t - 4.75) * 220;

    // Back cobalt crest
    ctx.fillStyle = "#1238ba";
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 18) {
      const y =
        470 +
        Math.sin((x + waveX * 0.5) * 0.007) * 95 +
        Math.sin((x - waveX * 0.3) * 0.02) * 28;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

    // Foreground cobalt frequency bars & waveform crest
    ctx.fillStyle = "#0a2a9c";
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 16) {
      const y =
        575 +
        Math.cos((x + waveX * 0.85) * 0.0065) * 85 +
        Math.sin((x + waveX) * 0.016) * 22;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

    // Glowing RGB-muted Stems EQ bars riding the cobalt sea
    for (let b = 0; b < 26; b++) {
      const bx = 90 + b * 56;
      const amp = 45 + Math.abs(Math.sin(b * 0.65 + t * 2.4)) * 115;
      ctx.fillStyle = b % 4 === 0 ? "rgba(236, 224, 216, 0.32)" : "rgba(255, 255, 255, 0.14)";
      ctx.fillRect(bx, 740 - amp, 28, amp);
    }
    ctx.restore();
  }

  // 3. Ochre / Brass Acoustic Beat: Studio monitor cones & turntable strobe dunes (5.4..10.6s)
  if (pOchre > 0.01) {
    ctx.save();
    ctx.globalAlpha = pOchre;
    const duneShift = (t - 7.3) * 180;

    ctx.fillStyle = "#c9953b";
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 20) {
      const y = 500 + Math.sin((x + duneShift * 0.4) * 0.0048) * 90;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#7a4a00";
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 20) {
      const y = 635 + Math.cos((x + duneShift * 0.7) * 0.0052) * 65;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

    // Large tactile Kevlar yellow/ochre woofer cone & strobe rings (homage to KRK / direct-drive platters)
    const cx = 1040 - duneShift * 0.25;
    const cy = 620;
    for (let ring = 4; ring >= 1; ring--) {
      ctx.beginPath();
      ctx.arc(cx, cy, ring * 64, 0, Math.PI * 2);
      ctx.fillStyle =
        ring === 4
          ? "#1a1513"
          : ring === 3
            ? "#d19b28"
            : ring === 2
              ? "#9c680b"
              : "#100d0c";
      ctx.fill();
    }
    // Strobe dots around platter rim
    ctx.fillStyle = "#ece0d8";
    for (let d = 0; d < 28; d++) {
      const ang = (d / 28) * Math.PI * 2 + t * 0.5;
      ctx.beginPath();
      ctx.arc(cx + Math.cos(ang) * 238, cy + Math.sin(ang) * 238, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // 4. Pull-back & Full DJ Booth Reveal (8.2..15.0s)
  if (pPullback > 0.01) {
    ctx.save();
    const scale = 2.45 - 1.45 * easeOutCubic(pBooth);
    const ty = 120 * (1 - easeOutCubic(pBooth));
    ctx.translate(W / 2, H / 2 + 45 + ty);
    ctx.scale(scale, scale);
    ctx.globalAlpha = easeOutCubic(pPullback);

    // Warm studio desk shadow
    ctx.fillStyle = "rgba(16, 13, 12, 0.14)";
    ctx.beginPath();
    ctx.roundRect(-520, 175, 1040, 44, 22);
    ctx.fill();

    // Studio table surface (oak/sandstone)
    ctx.fillStyle = "#d5c1b2";
    ctx.beginPath();
    ctx.roundRect(-540, 132, 1080, 56, 16);
    ctx.fill();

    // Left & Right Active Nearfield Monitors (KRK/Pioneer DM silhouette)
    for (const side of [-1, 1]) {
      const mx = side * 435;
      ctx.fillStyle = "#181413";
      ctx.beginPath();
      ctx.roundRect(mx - 64, -95, 128, 226, 18);
      ctx.fill();

      // Tweeter
      ctx.fillStyle = "#2b2421";
      ctx.beginPath();
      ctx.arc(mx, -36, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#c8101a";
      ctx.beginPath();
      ctx.arc(mx, -36, 5, 0, Math.PI * 2);
      ctx.fill();

      // Ochre woofer cone
      ctx.fillStyle = "#c9953b";
      ctx.beginPath();
      ctx.arc(mx, 56, 44, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#100d0c";
      ctx.beginPath();
      ctx.arc(mx, 56, 15, 0, Math.PI * 2);
      ctx.fill();
    }

    // Main Flagship DJ Controller / Standalone Console Chassis
    ctx.fillStyle = "#151211";
    ctx.beginPath();
    ctx.roundRect(-340, -56, 680, 206, 20);
    ctx.fill();
    ctx.strokeStyle = "rgba(236, 224, 216, 0.22)";
    ctx.lineWidth = 3;
    ctx.stroke();

    // Top Standalone Waveform Screen (Cobalt + Ochre + Cream bands = the landscape!)
    ctx.fillStyle = "#0b1126";
    ctx.beginPath();
    ctx.roundRect(-125, -42, 250, 54, 8);
    ctx.fill();
    // Three miniature bands on screen recalling hills/cobalt/ochre
    ctx.fillStyle = "#ece0d8";
    ctx.fillRect(-114, -32, 228, 8);
    ctx.fillStyle = "#0a2a9c";
    ctx.fillRect(-114, -20, 228, 11);
    ctx.fillStyle = "#c9953b";
    ctx.fillRect(-114, -6, 228, 9);
    // Red playhead needle
    ctx.fillStyle = "#c8101a";
    ctx.fillRect(-2, -38, 4, 46);

    // Dual Jog Wheels
    for (const side of [-1, 1]) {
      const jx = side * 212;
      const jy = 38;
      ctx.fillStyle = "#241f1d";
      ctx.beginPath();
      ctx.arc(jx, jy, 80, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = "#ece0d8";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(jx, jy, 64, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = "#0e0c0b";
      ctx.beginPath();
      ctx.arc(jx, jy, 44, 0, Math.PI * 2);
      ctx.fill();

      // Rotating cue ring
      ctx.strokeStyle = side === -1 ? "#0a2a9c" : "#c8101a";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(jx, jy, 28, t * 1.4, t * 1.4 + Math.PI * 1.35);
      ctx.stroke();

      // 4 performance pads below each jog
      for (let p = 0; p < 4; p++) {
        ctx.fillStyle = p === 0 ? "#c8101a" : p === 1 ? "#0a2a9c" : p === 2 ? "#c9953b" : "#38302c";
        ctx.beginPath();
        ctx.roundRect(jx - 62 + p * 32, 124, 24, 14, 3);
        ctx.fill();
      }
    }

    // Center 4-channel Mixer faders + EQ knobs
    for (let ch = 0; ch < 4; ch++) {
      const fx = -78 + ch * 52;
      // EQ knobs
      for (let k = 0; k < 3; k++) {
        ctx.fillStyle = "#2d2724";
        ctx.beginPath();
        ctx.arc(fx, 28 + k * 20, 7, 0, Math.PI * 2);
        ctx.fill();
      }
      // Channel fader slot & cap
      ctx.fillStyle = "#080706";
      ctx.fillRect(fx - 2, 82, 4, 42);
      ctx.fillStyle = "#ece0d8";
      ctx.fillRect(fx - 8, 92 + (ch % 2) * 10, 16, 8);
    }

    // Crossfader
    ctx.fillStyle = "#080706";
    ctx.fillRect(-52, 134, 104, 5);
    ctx.fillStyle = "#c8101a";
    ctx.fillRect(-8, 129, 16, 14);

    // Closed-back DJ headphones resting cleanly at left corner
    ctx.strokeStyle = "#100d0c";
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.arc(-435, 136, 46, Math.PI, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = "#c8101a";
    ctx.beginPath();
    ctx.roundRect(-488, 128, 22, 34, 8);
    ctx.roundRect(-404, 128, 22, 34, 8);
    ctx.fill();

    ctx.restore();
  }

  // 5. The Continuous Red XLR Audio Thread & Rolling Red Cue Ball across the whole film!
  ctx.save();
  const ballProgress = clamp(t / 15, 0, 1);
  // Path of the red signal ball from cream foreground -> cobalt peak -> ochre cone -> master rotary knob
  const bx =
    t < 5
      ? 340 + (t / 5) * 620
      : t < 10
        ? 960 - ((t - 5) / 5) * 280
        : 680 + ((t - 10) / 5) * 120;
  const by =
    t < 5
      ? 540 - Math.sin((t / 5) * Math.PI) * 180
      : t < 10
        ? 460 + Math.sin(((t - 5) / 5) * Math.PI) * 130
        : 480 + ((t - 10) / 5) * 100;

  // Trailing thick red XLR cable
  ctx.strokeStyle = "#c8101a";
  ctx.lineWidth = 12 - pBooth * 6;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-40, 690);
  ctx.bezierCurveTo(220, 670, bx - 220, by + 110, bx, by);
  ctx.stroke();

  // Red Cue / Vinyl Ball (shrinks neatly into the console's red Master Cue knob on reveal)
  const radius = 58 * (1 - pBooth * 0.72);
  ctx.translate(bx, by);
  ctx.rotate(ballProgress * Math.PI * 7);

  ctx.fillStyle = "#c8101a";
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fill();

  // Five dark-red vinyl groove arcs (#7d070d) echoing Ravel's iconic motif
  ctx.strokeStyle = "#7d070d";
  ctx.lineWidth = Math.max(2, radius * 0.06);
  for (let g = 1; g <= 5; g++) {
    ctx.beginPath();
    ctx.arc(0, 0, (radius * g) / 6, g * 0.5, g * 0.5 + Math.PI * 1.15);
    ctx.stroke();
  }

  // Crisp center spindle dot
  ctx.fillStyle = "#ece0d8";
  ctx.beginPath();
  ctx.arc(0, 0, Math.max(3, radius * 0.14), 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

export default function RavelDjScrollFilm() {
  const topRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const railRef = useRef<HTMLDivElement | null>(null);
  const railDiscRef = useRef<HTMLDivElement | null>(null);

  const s0Ref = useRef<HTMLDivElement | null>(null);
  const s1Ref = useRef<HTMLDivElement | null>(null);
  const s2Ref = useRef<HTMLDivElement | null>(null);
  const s3Ref = useRef<HTMLDivElement | null>(null);
  const s4Ref = useRef<HTMLDivElement | null>(null);
  const s4BtnRef = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const topEl = topRef.current;
    if (!canvas || !topEl) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const offscreen = document.createElement("canvas");
    offscreen.width = 1600;
    offscreen.height = 900;
    const offCtx = offscreen.getContext("2d");
    if (!offCtx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let stageHeight = window.innerHeight || 900;
    let cw = 1;
    let ch = 1;
    let isMobile = false;
    let railTravel = 220;

    let s = 0;
    let lastDrawnS = -999;
    let lastTs = performance.now();
    let rafId = 0;

    const overlays: {
      el: HTMLDivElement | null;
      timings: [number, number, number, number];
      fadeBtn?: HTMLAnchorElement | null;
    }[] = [
      { el: s0Ref.current, timings: [-1, -0.5, 0.3, 0.55] },
      { el: s1Ref.current, timings: [1.4, 1.65, 2.05, 2.25] },
      { el: s2Ref.current, timings: [2.85, 3.1, 3.55, 3.75] },
      { el: s3Ref.current, timings: [4.2, 4.32, 4.55, 4.68] },
      { el: s4Ref.current, timings: [5.15, 5.5, 9, 10], fadeBtn: s4BtnRef.current },
    ];

    function layout() {
      if (!canvas) return;
      stageHeight = window.innerHeight || 900;
      const vw = window.innerWidth || 1280;
      isMobile = vw <= 760 || window.innerHeight > vw;
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 2 : 1.5);
      cw = Math.max(1, Math.round(vw * dpr));
      ch = Math.max(1, Math.round(stageHeight * dpr));
      canvas.width = cw;
      canvas.height = ch;
      if (railRef.current) {
        railTravel = Math.max(40, railRef.current.clientHeight - 22);
      }
      lastDrawnS = -999;
    }

    function drawFrame(curS: number) {
      if (!ctx || !offCtx) return;
      let t: number;
      if (reducedMotion) {
        t = curS < 0.9 ? 0 : curS < 2.5 ? 5.0 : curS < 4.0 ? 7.4 : curS < 5.0 ? 11.0 : 14.8;
      } else {
        t = evalFilmTime(clamp(curS, 0, 6));
      }

      const frameIdx = clamp(Math.round(t * 24), 0, 360);
      renderDjSceneToVirtual(offCtx, t);

      if (isMobile) {
        const sky = getSkyColor(frameIdx);
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, cw, ch);

        const zoom = evalZoom(t);
        const pan = evalPan(t);
        const drawW = cw / zoom;
        const drawH = (drawW * 900) / 1600;
        const drawX = clamp(cw / 2 - pan * drawW, cw - drawW, 0);
        const drawY = ch - drawH;

        ctx.drawImage(offscreen, 0, 0, 1600, 900, drawX, drawY, drawW, drawH);

        // Seamless 13% top solid-to-clear sky gradient
        const gradH = drawH * 0.13;
        const g = ctx.createLinearGradient(0, drawY, 0, drawY + gradH);
        g.addColorStop(0, sky);
        g.addColorStop(1, `${sky}00`);
        ctx.fillStyle = g;
        ctx.fillRect(0, drawY - 2, cw, gradH + 4);
      } else {
        // Cover-fitted & centered on desktop
        const scale = Math.max(cw / 1600, ch / 900);
        const dw = 1600 * scale;
        const dh = 900 * scale;
        const dx = (cw - dw) / 2;
        const dy = (ch - dh) / 2;
        ctx.drawImage(offscreen, 0, 0, 1600, 900, dx, dy, dw, dh);
      }
    }

    function updateOverlays(curS: number) {
      for (const ov of overlays) {
        if (!ov.el) continue;
        const [inFrom, inTo, outFrom, outTo] = ov.timings;
        const visible = curS >= inFrom && curS <= outTo + 0.05;
        ov.el.style.visibility = visible ? "visible" : "hidden";
        if (!visible) continue;

        const lines = ov.el.querySelectorAll<HTMLElement>(".ln > span");
        lines.forEach((span, n) => {
          const gap = (inTo - inFrom) * 0.18 * n;
          const a = easeOutCubic(seg(curS, inFrom + gap, inTo + gap));
          const b = seg(curS, outFrom, outTo);
          const pct = (1 - a - b * b) * 112;
          span.style.transform = `translate3d(0, ${pct.toFixed(2)}%, 0)`;
        });

        if (ov.fadeBtn) {
          const a = easeOutCubic(seg(curS, inFrom, inTo));
          const b = seg(curS, outFrom, outTo);
          ov.fadeBtn.style.opacity = String(clamp(a * (1 - b), 0, 1));
        }
      }
    }

    function updateNavAndRail(curS: number) {
      if (railRef.current && railDiscRef.current) {
        const p = clamp(curS / 6, 0, 1);
        railDiscRef.current.style.transform = `translate3d(0, ${(p * railTravel).toFixed(1)}px, 0) rotate(${(p * 900).toFixed(1)}deg)`;
        railRef.current.style.opacity = curS > 6.3 ? "0" : "1";
      }
      window.dispatchEvent(new CustomEvent("mmdj-film-scroll", { detail: { s: curS } }));
    }

    function tick(now: number) {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
      lastTs = now;

      const goal = Math.max(0, window.scrollY / Math.max(1, stageHeight));
      if (reducedMotion) {
        s = goal;
      } else {
        const diff = goal - s;
        if (Math.abs(diff) < 0.0003) {
          s = goal;
        } else {
          s += diff * (1 - Math.exp(-dt / 0.1));
        }
      }

      if (Math.abs(s - lastDrawnS) > 0.0002) {
        if (s <= 7.1) {
          drawFrame(s);
          updateOverlays(s);
        }
        updateNavAndRail(s);
        lastDrawnS = s;
      }

      rafId = requestAnimationFrame(tick);
    }

    layout();
    drawFrame(0);
    updateOverlays(0);
    updateNavAndRail(0);
    rafId = requestAnimationFrame(tick);

    const onResize = () => layout();
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("load", onResize, { passive: true });
    document.fonts?.ready.then(layout).catch(() => {});

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("load", onResize);
    };
  }, []);

  const handleAnchor = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const target = document.getElementById(targetId);
    if (!target) return;
    const dist = Math.abs(target.getBoundingClientRect().top);
    const instant = dist > window.innerHeight * 3;
    target.scrollIntoView({ behavior: instant ? "auto" : "smooth", block: "start" });
    window.history.replaceState(null, "", `#${targetId}`);
  };

  return (
    <>
      {/* Fixed Right-Edge Rolling Vinyl Progress Rail */}
      <div ref={railRef} className="ravel-rail" aria-hidden="true">
        <div className="ravel-rail-line" />
        <div ref={railDiscRef} className="ravel-rail-disc">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
            <circle cx="12" cy="12" r="10.5" fill="#c8101a" />
            <path d="M6.5 8.5 A7 7 0 0 1 16 6.5" stroke="#7d070d" strokeWidth="1.2" strokeLinecap="round" />
            <path d="M18 10 A6.5 6.5 0 0 1 15 17.5" stroke="#7d070d" strokeWidth="1.2" strokeLinecap="round" />
            <path d="M10.5 18 A6 6 0 0 1 6 12.5" stroke="#7d070d" strokeWidth="1.2" strokeLinecap="round" />
            <path d="M8.8 10 A3.6 3.6 0 0 1 14.5 9.5" stroke="#7d070d" strokeWidth="1.1" strokeLinecap="round" />
            <path d="M15.2 13.8 A3.8 3.8 0 0 1 9.5 15" stroke="#7d070d" strokeWidth="1.1" strokeLinecap="round" />
            <circle cx="12" cy="12" r="1.8" fill="#ece0d8" />
          </svg>
        </div>
      </div>

      {/* Pinned 700svh Scroll-Scrubbed DJ Film Stage */}
      <div id="top" ref={topRef} className="ravel-film-wrap">
        <div className="ravel-stage">
          <canvas
            ref={canvasRef}
            id="film"
            role="img"
            aria-label="Un pulso de audio rojo recorre un paisaje de jog wheels crema, ondas azul cobalto y conos acústicos ocres hasta revelar una cabina de DJ completa conectada por un solo cable XLR rojo"
          />

          {/* s0: Opening Headline */}
          <div ref={s0Ref} id="s0" className="ravel-say">
            <div
              className="ravel-say-s0 absolute"
              style={{ left: "var(--pad)", top: "14%" }}
            >
              <h1
                className="ravel-h"
                style={{ fontSize: "clamp(48px, 7.2vw, 132px)" }}
              >
                <span className="ln">
                  <span>Todo empieza con</span>
                </span>
                <span className="ln">
                  <span>una mezcla.</span>
                </span>
              </h1>
              <p className="sub" style={{ marginTop: "0.9em", maxWidth: "24em" }}>
                <span className="ln">
                  <span>Equipamiento y cabinas de DJ para casa, club y eventos.</span>
                </span>
              </p>
            </div>
          </div>

          {/* s1: Cobalt Beat */}
          <div ref={s1Ref} id="s1" className="ravel-say">
            <div
              className="ravel-say-s1 absolute"
              style={{ left: "45%", top: "34%" }}
            >
              <h2 className="big" style={{ color: "var(--cobalt)" }}>
                <span className="ln">
                  <span>Control.</span>
                </span>
              </h2>
              <p className="sub">
                <span className="ln">
                  <span>Controladoras, Stems por IA y precisión al milímetro.</span>
                </span>
              </p>
              <span className="ln">
                <span>
                  <a
                    href="#configurador"
                    onClick={(e) => handleAnchor(e, "configurador")}
                    className="more"
                  >
                    Configurar mi cabina
                  </a>
                </span>
              </span>
            </div>
          </div>

          {/* s2: Ochre Beat */}
          <div ref={s2Ref} id="s2" className="ravel-say">
            <div
              className="ravel-say-s2 absolute"
              style={{ left: "var(--pad)", top: "13%" }}
            >
              <h2 className="big" style={{ color: "var(--ochre)" }}>
                <span className="ln">
                  <span>Pegada.</span>
                </span>
              </h2>
              <p className="sub">
                <span className="ln">
                  <span>Monitores, PA y auriculares sin distorsión.</span>
                </span>
              </p>
            </div>
          </div>

          {/* s3: Wait Beat */}
          <div ref={s3Ref} id="s3" className="ravel-say">
            <div
              className="ravel-say-s3 absolute font-black text-white"
              style={{
                left: "62%",
                top: "60%",
                fontSize: "clamp(34px, 4.6vw, 84px)",
                letterSpacing: "-0.055em",
                lineHeight: 0.88,
                textShadow: "0 4px 24px rgba(16,13,12,0.35)",
              }}
            >
              <span className="ln">
                <span>Espera.</span>
              </span>
            </div>
          </div>

          {/* s4: Full Booth Reveal */}
          <div ref={s4Ref} id="s4" className="ravel-say">
            <h2
              className="ravel-say-s4-h2 ravel-h absolute flex justify-between"
              style={{
                left: "var(--pad)",
                right: "calc(var(--pad) + 36px)",
                top: "11%",
                fontSize: "clamp(54px, 11vw, 200px)",
              }}
            >
              <span className="ln">
                <span>Tu</span>
              </span>
              <span className="ln">
                <span>cabina.</span>
              </span>
            </h2>

            <p
              className="ravel-say-s4-sub sub absolute"
              style={{ left: "var(--pad)", bottom: "36px", maxWidth: "14em", margin: 0 }}
            >
              <span className="ln">
                <span>Toda la cadena de sonido, en una sola mesa.</span>
              </span>
            </p>

            <a
              ref={s4BtnRef}
              href="#configurador"
              onClick={(e) => handleAnchor(e, "configurador")}
              className="ravel-say-s4-btn btn absolute"
              style={{ right: "calc(var(--pad) + 36px)", bottom: "32px" }}
            >
              Calcular presupuesto
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
