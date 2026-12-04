import { useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties } from "react";
import Snowfall from "react-snowfall";

/* ================= EFFECT SWITCHES (set any to false to turn it off) ================= */

const FX = {
  fallingEmoji: true,
  trail: true,          // golden sparkle trail behind the sleigh
  notes: true,          // floating music notes from the sleigh
  rudolphGlow: true,    // glowing red nose
  speech: true,         // "Ho Ho Ho!" bubbles
  giftBurst: true,      // gifts bounce + burst when they land
  crystals: true,       // ice crystals
  shootingStars: true,
  cursorSparkle: false, // sparkle trail behind the mouse (desktop only)
};

/* ================= TUNING (lower = cleaner screen) ================= */

const MAX_PARTICLES = 300;
const GIFT_INTERVAL = 2.2; // seconds between gifts
const TRAIL_RATE = 28; // sparkles per second
const NOTE_RATE = 0.6; // notes per second

/* ================= CHRISTMAS ITEMS ================= */

const CHRISTMAS_ITEMS = ["🎁", "🎄", "⭐", "🔔"];
const BUBBLE_TEXTS = ["Ho Ho Ho!", "Merry Christmas!", "Happy Holidays!", "Season’s Greetings!"];
const NOTE_CHARS = ["♪", "♫", "♬"];
const LANES = [0.5, 0.36, 0.62, 0.44]; // Santa's flight height (fraction of screen) for each pass
const GOLD = ["#E6B33C", "#F5C85A", "#FFE19A", "#D99A1F"];

/* Your reindeer silhouette (original 2231 x 2545 viewBox, faces LEFT), simplified. */
const REINDEER_PATH =
  "M697 0L713 93 715 131 710 159 698 189 679 218 616 289 635 292 661 292 735 281 647 312 619 316 572 318 547 329 519 359 500 392 487 431 485 472 510 471 537 479 552 492 563 516 579 511 598 487 618 478 662 471 682 473 694 478 696 486 691 494 659 517 629 528 578 536 570 540 616 691 642 772 669 843 697 904 719 945 746 984 782 1028 898 1145 924 1156 973 1188 1028 1220 1083 1245 1131 1262 1180 1271 1385 1278 1506 1291 1563 1304 1609 1320 1647 1340 1683 1369 1743 1333 1801 1278 1855 1204 1920 1087 1928 1084 1937 1091 1955 1136 1960 1184 1950 1236 1933 1276 1910 1316 1879 1348 1835 1377 1790 1396 1730 1406 1754 1432 1775 1463 1793 1501 1807 1545 1817 1613 1819 1769 1829 1817 1843 1860 1885 1906 2013 1994 2031 2016 2066 2076 2089 2135 2110 2218 2126 2314 2144 2340 2165 2358 2187 2371 2218 2379 2224 2386 2231 2427 2225 2471 2207 2514 2195 2529 2183 2539 2170 2544 2121 2522 2088 2496 2058 2463 2039 2428 2013 2364 1993 2286 1982 2233 1963 2183 1941 2149 1915 2121 1880 2094 1856 2081 1766 2063 1691 2042 1635 2021 1561 1984 1514 1952 1472 1916 1334 1773 1101 1724 1050 1718 957 1729 804 1765 736 1767 694 1766 643 1757 597 1744 555 1726 515 1703 453 1715 396 1712 217 1649 195 1645 188 1649 189 1656 201 1733 220 1790 249 1849 278 1900 305 1935 364 1970 373 1981 371 2099 368 2105 363 2105 273 2039 236 1998 214 1964 187 1937 161 1903 150 1883 80 1718 3 1591 0 1573 2 1555 11 1533 42 1507 81 1484 121 1468 174 1462 246 1465 388 1480 370 1444 357 1405 347 1361 340 1312 342 1267 362 1176 374 1105 376 1066 370 992 360 915 356 902 337 858 315 829 285 810 238 795 198 789 124 786 93 777 65 757 48 739 37 717 37 699 45 684 68 669 196 623 215 609 246 572 270 550 305 530 354 509 301 375 272 356 252 340 202 274 263 334 283 346 298 348 303 313 319 289 316 269 302 246 263 213 304 234 335 259 336 235 333 195 296 171 247 124 299 159 333 177 325 140 303 106 249 47 312 102 335 128 350 150 361 178 367 207 367 284 392 282 384 225 407 277 467 250 415 295 427 315 442 330 454 337 471 339 511 303 556 282 570 260 574 247 574 233 553 183 588 223 595 239 600 259 625 234 656 194 635 155 619 78 646 138 667 173 671 178 682 163 695 136 700 112 701 69ZM398 305L348 321 341 330 340 348 345 383 360 423 376 451 404 491 409 489 449 369 415 339Z";
const DEER_W = 66; // drawn width inside the 310 x 110 sleigh viewBox
const DEER_S = DEER_W / 2231;

/* ================= TYPES ================= */

interface FallingItem {
  id: number;
  emoji: string;
  left: number;
  duration: number;
  delay: number;
  size: number;
  sway: number;
}

interface FallingGift {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rotation: number;
  rotationSpeed: number;
  size: number;
  color: string;
  ribbon: string;
  floor: number;
  bounces: number;
  state: "fall" | "rest";
  rest: number;
  age: number;
  alpha: number;
}

interface Particle {
  kind: "star" | "dot" | "note";
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  max: number;
  size: number;
  col: string;
  rot: number;
  vr: number;
  grav: number;
  ph: number;
  ch?: string;
}

interface Crystal {
  x: number;
  y: number;
  r: number;
  rot: number;
  vr: number;
  sp: number;
  ph: number;
  a: number;
}

interface Shoot {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  max: number;
}

/* ================= HELPERS ================= */

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const rnd = (a: number, b: number) => a + Math.random() * (b - a);
const smooth = (a: number, b: number, x: number) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

const isFestiveSeason = (d: Date = new Date()) =>
  d.getMonth() === 11 || (d.getMonth() === 0 && d.getDate() <= 6); // Dec 1 - Jan 6

const makeSprite = (rgb: string, size = 64) => {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d")!;
  const gr = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  gr.addColorStop(0, `rgba(${rgb},1)`);
  gr.addColorStop(0.4, `rgba(${rgb},0.45)`);
  gr.addColorStop(1, `rgba(${rgb},0)`);
  g.fillStyle = gr;
  g.fillRect(0, 0, size, size);
  return c;
};

const drawBox = (
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  s: number,
  rot: number,
  body: string,
  ribbon: string,
  alpha: number,
) => {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = body;
  ctx.fillRect(-s / 2, -s / 2 + s * 0.18, s, s * 0.82);
  ctx.fillRect(-s * 0.56, -s / 2, s * 1.12, s * 0.26);
  ctx.fillStyle = "rgba(0,0,0,0.16)";
  ctx.fillRect(-s * 0.56, -s / 2, s * 1.12, s * 0.26);
  ctx.fillStyle = ribbon;
  ctx.fillRect(-s * 0.09, -s / 2, s * 0.18, s);
  ctx.beginPath();
  ctx.ellipse(-s * 0.18, -s / 2 - s * 0.07, s * 0.18, s * 0.12, -0.5, 0, 6.283);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(s * 0.18, -s / 2 - s * 0.07, s * 0.18, s * 0.12, 0.5, 0, 6.283);
  ctx.fill();
  ctx.restore();
};

const drawStar = (ctx: CanvasRenderingContext2D, x: number, y: number, r: number, rot: number) => {
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const a = rot + (i * Math.PI) / 4;
    const rr = i % 2 === 0 ? r : r * 0.3;
    const px = x + Math.cos(a) * rr;
    const py = y + Math.sin(a) * rr;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
};

const drawCrystal = (ctx: CanvasRenderingContext2D, x: number, y: number, r: number, rot: number, a: number) => {
  ctx.strokeStyle = `rgba(120,152,212,${a})`;
  ctx.lineWidth = Math.max(0.8, r * 0.13);
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const ang = rot + (i * Math.PI) / 3;
    const c = Math.cos(ang);
    const s = Math.sin(ang);
    ctx.moveTo(x, y);
    ctx.lineTo(x + c * r, y + s * r);
    const bx = x + c * r * 0.58;
    const by = y + s * r * 0.58;
    ctx.moveTo(bx, by);
    ctx.lineTo(bx + Math.cos(ang + 0.9) * r * 0.3, by + Math.sin(ang + 0.9) * r * 0.3);
    ctx.moveTo(bx, by);
    ctx.lineTo(bx + Math.cos(ang - 0.9) * r * 0.3, by + Math.sin(ang - 0.9) * r * 0.3);
  }
  ctx.stroke();
};

/* ================= REINDEER (your SVG, running legs) ================= */

const Deer = ({
  x,
  y = 16,
  lead,
  delay,
}: {
  x: number;
  y?: number;
  lead?: boolean;
  delay: string;
}) => (
  <g className="santa-deer" style={{ animationDelay: delay }}>
    {/* flip horizontally: the artwork faces left, Santa flies right */}
    <g transform={`translate(${x + DEER_W} ${y}) scale(${-DEER_S} ${DEER_S})`}>
      {/* body (without the legs) */}
      <path d={REINDEER_PATH} fill="url(#santa-fur)" clipPath="url(#santa-c-body)" />

      {/* front legs and hind legs swing in opposite directions = running */}
      <g className="santa-legs santa-legs-front" style={{ animationDelay: delay }}>
        <path d={REINDEER_PATH} fill="url(#santa-fur)" clipPath="url(#santa-c-front)" />
      </g>
      <g className="santa-legs santa-legs-hind" style={{ animationDelay: delay }}>
        <path d={REINDEER_PATH} fill="url(#santa-fur)" clipPath="url(#santa-c-hind)" />
      </g>

      {/* gold harness + bell */}
      <path
        d="M520 1010C560 1200 560 1350 500 1500"
        stroke="#E6B33C"
        strokeWidth="46"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="505" cy="1500" r="42" fill="#F5C85A" />

      {/* Rudolph on the lead */}
      {lead && (
        <>
          <circle className="santa-nose" cx="60" cy="712" r="190" fill="#FF2D2D" opacity=".18" />
          <circle className="santa-nose" cx="60" cy="712" r="78" fill="#FF2D2D" />
        </>
      )}
    </g>
  </g>
);

/* ================= SANTA SLEIGH ================= */

const SantaSleigh = () => (
  <svg viewBox="0 0 310 110" className="santa-sleigh-svg" aria-hidden="true">
    <defs>
      <linearGradient id="santa-fur" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#5B3A27" />
        <stop offset="1" stopColor="#2A1A11" />
      </linearGradient>

      {/* cuts of the reindeer silhouette (original 2231 x 2545 coordinates) */}
      <clipPath id="santa-c-body">
        <path
          clipRule="evenodd"
          d="M-100 -100H2400V2700H-100ZM-50 1445H400V2200H-50ZM1330 1700H2300V2600H1330Z"
        />
      </clipPath>
      <clipPath id="santa-c-front">
        <path d="M-50 1445H470V2200H-50Z" />
      </clipPath>
      <clipPath id="santa-c-hind">
        <path d="M1330 1640H2300V2600H1330Z" />
      </clipPath>
    </defs>

    {/* Reins: sleigh -> deer 1 -> deer 2 */}
    <path d="M116 66 152 52M195 55 227 52" stroke="#C48A18" strokeWidth="1.3" fill="none" />

    {/* Reindeers */}
    <Deer x={140} delay="-0.45s" />
    <Deer x={216} lead delay="0s" />

    {/* Gift Bag */}
    <rect x="20" y="30" width="12" height="12" rx="1.5" fill="#1E88E5" />
    <rect x="25" y="30" width="2.5" height="12" fill="#fff" />

    {/* Santa Sack */}
    <path d="M17 66Q8 40 28 38Q42 40 38 66Z" fill="#8D5A2B" />

    {/* Santa Body */}
    <ellipse cx="66" cy="56" rx="15" ry="14" fill="#D32F2F" />
    <rect x="52" y="58" width="28" height="4" fill="#222" />
    <rect x="62" y="57" width="7" height="6" fill="#FFD54F" />

    {/* Santa Face */}
    <circle cx="66" cy="35" r="8.5" fill="#F4C7A1" />
    <circle cx="63" cy="34" r="1" fill="#333" />
    <circle cx="69" cy="34" r="1" fill="#333" />
    <circle cx="66" cy="37" r="1.6" fill="#E8A07A" />

    {/* Beard */}
    <path d="M57.5 37Q66 58 74.5 37Q66 43 57.5 37Z" fill="#fff" />

    {/* Santa Hat */}
    <path d="M57 31Q58 14 72 14Q80 14 83 24Q76 22 75 31Z" fill="#D32F2F" />
    <rect x="55.5" y="28.5" width="21" height="5" rx="2.5" fill="#fff" />
    <circle cx="83" cy="25" r="4" fill="#fff" />

    {/* Waving Hand */}
    <g className="santa-arm">
      <path d="M74 52 92 44" stroke="#D32F2F" strokeWidth="6" strokeLinecap="round" />
      <circle cx="94" cy="43" r="3.2" fill="#fff" />
    </g>

    {/* Sleigh */}
    <path d="M22 60H114Q120 60 118 68Q112 92 90 92H38Q20 90 22 60Z" fill="#B71C1C" />
    <rect x="22" y="58" width="94" height="4" rx="2" fill="#FFD54F" />
    <path d="M25 72H114" stroke="#FFD54F" strokeWidth="2.5" />

    {/* Sleigh Runners */}
    <path d="M44 92V100M90 92V100" stroke="#FFD54F" strokeWidth="2.5" />
    <path
      d="M8 96Q8 103 16 103H110Q124 103 122 90"
      stroke="#C48A18"
      strokeWidth="3.5"
      fill="none"
      strokeLinecap="round"
    />
    <circle cx="118" cy="58" r="3" fill="#FFE08A" />
  </svg>
);

/* ================= SANTA + ALL CANVAS EFFECTS ================= */

const SantaAnimation = () => {
  const santaRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const bubbleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const santa = santaRef.current;
    const canvas = canvasRef.current;
    const bubble = bubbleRef.current;

    if (!santa || !canvas || !bubble) return;

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    const glow = makeSprite("255,196,80");
    const redGlow = makeSprite("255,50,40");

    let width = window.innerWidth;
    let height = window.innerHeight;
    let SW = width <= 768 ? 155 : 210;
    let SH = (SW * 110) / 310;

    let animationFrame = 0;
    let lastTime = 0;
    let elapsed = 0;
    let lastGiftTime = 0;
    let prevSantaX = 0;
    let emitStar = 0;
    let emitNote = 0;
    let nextShoot = rnd(8, 12);
    let bubbleIdx = -1;

    const FLIGHT_DURATION = 16;
    const WAVE_HEIGHT = 75;

    const gifts: FallingGift[] = [];
    const particles: Particle[] = [];
    const flashes: { x: number; y: number; t: number }[] = [];
    const shoots: Shoot[] = [];
    let crystals: Crystal[] = [];

    /* ================= RESIZE ================= */

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      SW = width <= 768 ? 155 : 210;
      SH = (SW * 110) / 310;
      santa.style.width = `${SW}px`;

      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const n = Math.round(clamp((width * height) / 140000, 5, 12));
      crystals = FX.crystals
        ? Array.from({ length: n }, () => ({
            x: rnd(0, width),
            y: rnd(0, height),
            r: rnd(5, 10),
            rot: rnd(0, 6.28),
            vr: rnd(-0.5, 0.5),
            sp: rnd(16, 38),
            ph: rnd(0, 6.28),
            a: rnd(0.25, 0.55),
          }))
        : [];
    };

    resize();

    window.addEventListener("resize", resize);

    /* ================= CURSOR SPARKLES ================= */

    let lastPX = -999;
    let lastPY = -999;

    const onMove = (e: PointerEvent) => {
      if (!FX.cursorSparkle || e.pointerType !== "mouse") return;

      const dx = e.clientX - lastPX;
      const dy = e.clientY - lastPY;

      if (dx * dx + dy * dy < 400) return;

      lastPX = e.clientX;
      lastPY = e.clientY;

      if (particles.length > MAX_PARTICLES) return;

      const star = Math.random() < 0.7;

      particles.push({
        kind: star ? "star" : "dot",
        x: e.clientX + rnd(-4, 4),
        y: e.clientY + rnd(-4, 4),
        vx: rnd(-30, 30),
        vy: rnd(-10, 40),
        life: 0,
        max: rnd(0.5, 1),
        size: rnd(2, 4),
        col: Math.random() < 0.75 ? GOLD[(Math.random() * GOLD.length) | 0] : "#9DB6E0",
        rot: rnd(0, 6.28),
        vr: rnd(-4, 4),
        grav: 90,
        ph: 0,
      });
    };

    window.addEventListener("pointermove", onMove, { passive: true });

    /* ================= BURST (gift landing) ================= */

    const burst = (x: number, y: number, n: number) => {
      flashes.push({ x, y, t: 0 });

      for (let i = 0; i < n; i++) {
        const a = rnd(-Math.PI * 0.98, -Math.PI * 0.02);
        const sp = rnd(50, 170);

        particles.push({
          kind: "star",
          x,
          y,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp,
          life: 0,
          max: rnd(0.5, 1),
          size: rnd(2.5, 5),
          col: Math.random() < 0.2 ? "#E0453A" : GOLD[(Math.random() * GOLD.length) | 0],
          rot: rnd(0, 6.28),
          vr: rnd(-4, 4),
          grav: 220,
          ph: 0,
        });
      }
    };

    /* ================= CREATE GIFT ================= */

    const createGift = (x: number, y: number) => {
      const colors: [string, string][] = [
        ["#D32F2F", "#FFD54F"],
        ["#1E88E5", "#FFFFFF"],
        ["#43A047", "#FFD54F"],
        ["#8E24AA", "#FFE082"],
        ["#F57C00", "#FFFFFF"],
      ];

      const selected = colors[Math.floor(Math.random() * colors.length)];

      gifts.push({
        x,
        y,

        vx: Math.random() * 55 - 27,
        vy: 20 + Math.random() * 35,

        rotation: Math.random() * Math.PI,
        rotationSpeed: Math.random() * 5 - 2.5,

        size: 13 + Math.random() * 7,

        color: selected[0],
        ribbon: selected[1],

        floor: height - rnd(10, 30),
        bounces: 0,
        state: "fall",
        rest: 0,
        age: 0,
        alpha: 1,
      });
    };

    /* ================= ANIMATION LOOP ================= */

    const animate = (now: number) => {
      if (!lastTime) lastTime = now;

      const dt = Math.min((now - lastTime) / 1000, 0.04);

      lastTime = now;
      elapsed += dt;

      /*
       * Santa Flight Progress (a new height lane for every pass)
       */

      const pass = Math.floor(elapsed / FLIGHT_DURATION);
      const progress = (elapsed % FLIGHT_DURATION) / FLIGHT_DURATION;

      const startX = -SW - 30;
      const endX = width + 30;

      const santaX = startX + (endX - startX) * progress;

      const wave = Math.min(WAVE_HEIGHT, height * 0.12);
      const centerY = clamp(height * LANES[pass % LANES.length], SH / 2 + wave + 10, height - SH / 2 - wave - 10);

      const santaY = centerY + Math.sin(progress * Math.PI * 4) * wave;

      const rotDeg = Math.cos(progress * Math.PI * 4) * 3;

      santa.style.transform = `
        translate3d(
          ${santaX}px,
          ${santaY}px,
          0
        )
        translateY(-50%)
        rotate(${rotDeg}deg)
      `;

      /*
       * Helper: sleigh point -> screen point
       */

      const rad = (rotDeg * Math.PI) / 180;
      const cos = Math.cos(rad);
      const sin = Math.sin(rad);
      const cx = santaX + SW / 2;
      const cy = santaY;

      const toScreen = (lx: number, ly: number) => {
        const ux = (lx / 310 - 0.5) * SW;
        const uy = (ly / 110 - 0.5) * SH;

        return { x: cx + ux * cos - uy * sin, y: cy + ux * sin + uy * cos };
      };

      const flying = santaX > -SW * 0.4 && santaX < width + SW * 0.1;

      let vsx = dt > 0 ? (santaX - prevSantaX) / dt : 0;
      if (vsx < 0) vsx = 0;
      prevSantaX = santaX;

      /*
       * Drop Gifts
       */

      if (santaX > 0 && santaX < width && elapsed - lastGiftTime >= GIFT_INTERVAL) {
        const p = toScreen(70, 95);

        createGift(p.x, p.y);

        lastGiftTime = elapsed;
      }

      /*
       * Golden sparkle trail
       */

      if (FX.trail && flying && particles.length < MAX_PARTICLES) {
        emitStar += dt * TRAIL_RATE;

        while (emitStar >= 1) {
          emitStar -= 1;

          const o = toScreen(rnd(6, 110), rnd(94, 106));

          particles.push({
            kind: "star",
            x: o.x,
            y: o.y,
            vx: -vsx * rnd(0.03, 0.12) + rnd(-14, 14),
            vy: rnd(-6, 22),
            life: 0,
            max: rnd(0.8, 1.4),
            size: rnd(2, 4.5),
            col: GOLD[(Math.random() * GOLD.length) | 0],
            rot: rnd(0, 6.28),
            vr: rnd(-3, 3),
            grav: 0,
            ph: 0,
          });
        }
      }

      /*
       * Floating music notes
       */

      if (FX.notes && flying && particles.length < MAX_PARTICLES) {
        emitNote += dt * NOTE_RATE;

        while (emitNote >= 1) {
          emitNote -= 1;

          const o = toScreen(rnd(20, 100), 70);

          particles.push({
            kind: "note",
            x: o.x,
            y: o.y,
            vx: rnd(-10, 10) - vsx * 0.08,
            vy: -rnd(25, 45),
            life: 0,
            max: 2.2,
            size: rnd(14, 19),
            col: GOLD[(Math.random() * GOLD.length) | 0],
            rot: 0,
            vr: 0,
            grav: 0,
            ph: rnd(0, 6.28),
            ch: NOTE_CHARS[(Math.random() * NOTE_CHARS.length) | 0],
          });
        }
      }

      /*
       * Shooting stars
       */

      if (FX.shootingStars && elapsed >= nextShoot) {
        nextShoot = elapsed + rnd(14, 26);

        const dir = Math.random() < 0.5 ? 1 : -1;
        const speed = rnd(650, 900);
        const angle = rnd(0.35, 0.6);

        shoots.push({
          x: width * rnd(0.2, 0.9),
          y: height * rnd(0.04, 0.22),
          vx: Math.cos(angle) * speed * dir,
          vy: Math.sin(angle) * speed,
          life: 0,
          max: rnd(0.9, 1.3),
        });
      }

      /*
       * Speech bubble
       */

      if (FX.speech) {
        const cycle = 5.5;
        const bt = elapsed % cycle;
        const idx = Math.floor(elapsed / cycle);
        const u = (bt - 1.2) / 2.4;
        const visible = santaX > 20 && santaX < width - SW - 20 && u >= 0 && u <= 1;

        if (visible) {
          if (idx !== bubbleIdx) {
            bubble.textContent = BUBBLE_TEXTS[idx % BUBBLE_TEXTS.length];
            bubbleIdx = idx;
          }

          const p = toScreen(66, 8);
          const sc = 0.6 + 0.4 * smooth(0, 0.12, u);

          bubble.style.opacity = String(smooth(0, 0.1, u) * (1 - smooth(0.85, 1, u)));
          bubble.style.transform = `translate3d(${p.x}px,${p.y - 6}px,0) translate(-50%,-100%) scale(${sc})`;
        } else {
          bubble.style.opacity = "0";
        }
      }

      /*
       * Clear Canvas
       */

      ctx.clearRect(0, 0, width, height);

      /*
       * Ice crystals
       */

      for (const c of crystals) {
        c.y += c.sp * dt;
        c.rot += c.vr * dt;

        if (c.y > height + 12) {
          c.y = -12;
          c.x = rnd(0, width);
        }

        drawCrystal(ctx, c.x + Math.sin(elapsed * 0.7 + c.ph) * 14, c.y, c.r, c.rot, c.a);
      }

      /*
       * Shooting stars: update + draw
       */

      for (let i = shoots.length - 1; i >= 0; i--) {
        const s = shoots[i];

        s.life += dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;

        if (s.life >= s.max) {
          shoots.splice(i, 1);
          continue;
        }

        const a = Math.sin((Math.PI * s.life) / s.max);
        const len = 150;
        const ang = Math.atan2(s.vy, s.vx);
        const tx = s.x - Math.cos(ang) * len;
        const ty = s.y - Math.sin(ang) * len;

        const grad = ctx.createLinearGradient(s.x, s.y, tx, ty);
        grad.addColorStop(0, `rgba(255,200,90,${a})`);
        grad.addColorStop(1, "rgba(255,200,90,0)");

        ctx.globalAlpha = 1;
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2.4;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(tx, ty);
        ctx.stroke();

        ctx.globalAlpha = a * 0.6;
        ctx.drawImage(glow, s.x - 12, s.y - 12, 24, 24);

        ctx.globalAlpha = a;
        ctx.fillStyle = "#FFE19A";
        drawStar(ctx, s.x, s.y, 5, elapsed * 3);

        if (particles.length < MAX_PARTICLES && Math.random() < dt * 14) {
          particles.push({
            kind: "star",
            x: s.x,
            y: s.y,
            vx: rnd(-20, 20),
            vy: rnd(-10, 30),
            life: 0,
            max: rnd(0.5, 0.9),
            size: rnd(1.8, 3.4),
            col: GOLD[(Math.random() * GOLD.length) | 0],
            rot: rnd(0, 6.28),
            vr: rnd(-3, 3),
            grav: 0,
            ph: 0,
          });
        }
      }

      /*
       * Update and Draw Falling Gifts
       */

      for (let i = gifts.length - 1; i >= 0; i--) {
        const gift = gifts[i];

        gift.age += dt;

        if (gift.state === "fall") {
          gift.x += gift.vx * dt;
          gift.y += gift.vy * dt;

          // Gravity

          gift.vy += 125 * dt;

          // Rotation

          gift.rotation += gift.rotationSpeed * dt;

          // Landing: one bounce + sparkle burst, then rest

          if (gift.y >= gift.floor) {
            gift.y = gift.floor;

            if (gift.bounces === 0) {
              gift.vy = -gift.vy * 0.38;
              gift.vx *= 0.5;
              gift.rotationSpeed *= 0.4;
              gift.bounces = 1;

              if (FX.giftBurst) burst(gift.x, gift.y, 10);
            } else {
              gift.state = "rest";
              gift.vx = 0;
              gift.vy = 0;
              gift.rotationSpeed = 0;
            }
          }
        } else {
          gift.rest += dt;

          if (gift.rest > 0.5) gift.alpha = 1 - (gift.rest - 0.5) / 0.7;

          if (gift.alpha <= 0) {
            gifts.splice(i, 1);
            continue;
          }
        }

        const pop = 0.5 + 0.5 * clamp(gift.age / 0.2, 0, 1);

        ctx.globalAlpha = gift.alpha * 0.22;
        ctx.drawImage(glow, gift.x - gift.size * 1.5, gift.y - gift.size * 1.5, gift.size * 3, gift.size * 3);

        drawBox(ctx, gift.x, gift.y, gift.size * pop, gift.rotation, gift.color, gift.ribbon, gift.alpha);
      }

      /*
       * Particles: sparkle trail, notes, bursts, cursor sparkles
       */

      for (let i = particles.length - 1; i >= 0; i--) {
        const q = particles[i];

        q.life += dt;

        if (q.life >= q.max) {
          particles.splice(i, 1);
          continue;
        }

        q.x += q.vx * dt + (q.kind === "note" ? Math.sin(q.life * 3 + q.ph) * 10 * dt : 0);
        q.y += q.vy * dt;
        q.vy += q.grav * dt;
        q.rot += q.vr * dt;

        const a = 1 - q.life / q.max;

        if (q.kind === "star") {
          ctx.globalAlpha = a * 0.3;
          ctx.drawImage(glow, q.x - q.size * 2.2, q.y - q.size * 2.2, q.size * 4.4, q.size * 4.4);

          ctx.globalAlpha = clamp(a * 1.2, 0, 1);
          ctx.fillStyle = q.col;
          drawStar(ctx, q.x, q.y, q.size * (0.5 + 0.5 * a), q.rot);
        } else if (q.kind === "dot") {
          ctx.globalAlpha = a * 0.8;
          ctx.fillStyle = q.col;
          ctx.beginPath();
          ctx.arc(q.x, q.y, q.size * 0.5, 0, 6.283);
          ctx.fill();
        } else {
          ctx.globalAlpha = Math.min(1, a * 1.6);
          ctx.fillStyle = q.col;
          ctx.font = `${q.size}px serif`;
          ctx.fillText(q.ch ?? "♪", q.x, q.y);
        }
      }

      /*
       * Gold rings
       */

      for (let i = flashes.length - 1; i >= 0; i--) {
        const f = flashes[i];

        f.t += dt;

        if (f.t > 0.5) {
          flashes.splice(i, 1);
          continue;
        }

        const u = f.t / 0.5;

        ctx.globalAlpha = (1 - u) * 0.6;
        ctx.strokeStyle = "#E6B33C";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(f.x, f.y, 6 + 40 * u, 0, 6.283);
        ctx.stroke();
      }

      /*
       * Rudolph's glowing nose
       */

      if (FX.rudolphGlow && flying) {
        const n = toScreen(280, 37);

        ctx.globalAlpha = 0.5 + 0.25 * Math.sin(elapsed * 6);
        ctx.drawImage(redGlow, n.x - SW * 0.07, n.y - SW * 0.07, SW * 0.14, SW * 0.14);
      }

      ctx.globalAlpha = 1;

      animationFrame = requestAnimationFrame(animate);
    };

    animationFrame = requestAnimationFrame(animate);

    /* ================= CLEANUP ================= */

    return () => {
      cancelAnimationFrame(animationFrame);

      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <>
      {/* Santa Flight */}

      <div ref={santaRef} className="santa-flight" aria-hidden="true">
        <SantaSleigh />
      </div>

      {/* Speech bubble */}

      <div ref={bubbleRef} className="santa-bubble" aria-hidden="true" />

      {/* Gifts + sparkles + everything else drawn on canvas */}

      <canvas ref={canvasRef} className="santa-gift-canvas" aria-hidden="true" />

      {/* Santa Animation Styles */}

      <style>
        {`
          /* ================= SANTA ================= */

          .santa-flight {
            position: fixed;

            top: 0;
            left: 0;

            width: 210px;

            z-index: 10001;

            pointer-events: none;

            will-change: transform;

            filter:
              drop-shadow(
                0 8px 8px rgba(40, 50, 90, 0.18)
              );
          }

          .santa-sleigh-svg {
            display: block;

            width: 100%;
            height: auto;

            overflow: visible;
          }

          /* ================= RUNNING REINDEER ================= */

          .santa-legs {
            transform-box: fill-box;

            animation:
              santaRun 0.45s ease-in-out infinite alternate;
          }

          .santa-legs-front {
            transform-origin: 17.9% 62.5%;
          }

          .santa-legs-hind {
            transform-origin: 74% 66.8%;

            animation-direction: alternate-reverse;
          }

          @keyframes santaRun {
            from {
              transform: rotate(-16deg);
            }

            to {
              transform: rotate(14deg);
            }
          }

          .santa-deer {
            transform-box: fill-box;
            transform-origin: 50% 70%;

            animation:
              santaLeap 0.9s ease-in-out infinite;
          }

          @keyframes santaLeap {
            0%,
            100% {
              transform: translateY(0) rotate(2deg);
            }

            50% {
              transform: translateY(-4px) rotate(-3deg);
            }
          }

          /* ================= SANTA HAND ================= */

          .santa-arm {
            transform-box: fill-box;
            transform-origin: 0% 50%;

            animation:
              santaWave 0.65s ease-in-out infinite alternate;
          }

          @keyframes santaWave {
            from {
              transform: rotate(-25deg);
            }

            to {
              transform: rotate(20deg);
            }
          }

          /* ================= RUDOLPH NOSE ================= */

          .santa-nose {
            animation:
              santaNoseGlow 0.8s ease-in-out infinite alternate;
          }

          @keyframes santaNoseGlow {
            from {
              opacity: 0.5;
            }

            to {
              opacity: 1;
            }
          }

          /* ================= SPEECH BUBBLE ================= */

          .santa-bubble {
            position: fixed;

            top: 0;
            left: 0;

            z-index: 10004;

            pointer-events: none;

            opacity: 0;

            transform-origin: 50% 100%;

            will-change: transform, opacity;

            padding: 6px 12px;

            border-radius: 14px;

            background: #fff;

            border: 2px solid #E6B33C;

            color: #B71C1C;

            font: 800 13px/1.2 system-ui, -apple-system, "Segoe UI", sans-serif;

            white-space: nowrap;

            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.18);
          }

          .santa-bubble::after {
            content: "";

            position: absolute;

            left: 50%;
            bottom: -6px;

            width: 10px;
            height: 10px;

            margin-left: -5px;

            background: #fff;

            border-right: 2px solid #E6B33C;
            border-bottom: 2px solid #E6B33C;

            transform: rotate(45deg);
          }

          /* ================= GIFT CANVAS ================= */

          .santa-gift-canvas {
            position: fixed;

            inset: 0;

            width: 100%;
            height: 100%;

            pointer-events: none;

            z-index: 10002;
          }

          /* ================= MOBILE ================= */

          @media (max-width: 768px) {
            .santa-flight {
              width: 155px;
            }

            .santa-bubble {
              font-size: 11px;

              padding: 5px 9px;
            }
          }
        `}
      </style>
    </>
  );
};

/* ================= MAIN SNOWFALL EFFECT ================= */

const SnowfallEffect = ({ onlyInSeason = false }: { onlyInSeason?: boolean }) => {
  const fallingItems = useMemo<FallingItem[]>(
    () =>
      Array.from({ length: CHRISTMAS_ITEMS.length }, (_, i) => ({
        id: i,
        emoji: CHRISTMAS_ITEMS[i],

        left: i === 0 ? 50 : Math.random() * 100,

        duration: i === 0 ? 16 : 14 + Math.random() * 10,

        delay: Math.random() * 15,

        size: i === 0 ? 34 : 18 + Math.random() * 10,

        sway: i === 0 ? 5 : Math.random() * 60 - 30,
      })),
    [],
  );

  // nothing is shown for visitors who prefer reduced motion (or outside the season, if onlyInSeason)
  const [disabled] = useState(() => {
    if (typeof window === "undefined") return true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return true;
    if (onlyInSeason && !isFestiveSeason()) return true;
    return false;
  });

  if (disabled) return null;

  return (
    <>
      {/* ================= ICE BLUE SNOWFALL ================= */}

      <Snowfall
        color="#A9D5F0"
        snowflakeCount={18}
        speed={[0.5, 1.5]}
        wind={[-0.4, 0.8]}
        radius={[1.5, 3]}
        rotationSpeed={[-0.5, 0.5]}
        style={{
          position: "fixed",
          width: "100%",
          height: "100vh",
          top: 0,
          left: 0,
          pointerEvents: "none",
          zIndex: 9999,
        }}
      />

      {/* ================= CHAMPAGNE GOLD SNOWFALL ================= */}

      <Snowfall
        color="#E6B33C"
        snowflakeCount={4}
        speed={[0.5, 1.2]}
        wind={[-0.3, 0.5]}
        radius={[1, 2]}
        style={{
          position: "fixed",
          width: "100%",
          height: "100vh",
          top: 0,
          left: 0,
          pointerEvents: "none",
          zIndex: 9999,
        }}
      />

      {/* ================= CHRISTMAS RED SNOWFALL ================= */}

      <Snowfall
        color="#D98B8B"
        snowflakeCount={2}
        speed={[0.5, 1]}
        wind={[-0.3, 0.5]}
        radius={[1, 2]}
        style={{
          position: "fixed",
          width: "100%",
          height: "100vh",
          top: 0,
          left: 0,
          pointerEvents: "none",
          zIndex: 9999,
        }}
      />

      {/* ================= FALLING CHRISTMAS DECORATIONS ================= */}

      {FX.fallingEmoji && (
        <div className="christmas-fall-container">
          {fallingItems.map((item) => (
            <span
              key={item.id}
              className="christmas-fall-item"
              style={
                {
                  left: `${item.left}%`,
                  fontSize: `${item.size}px`,
                  animationDuration: `${item.duration}s`,
                  animationDelay: `-${item.delay}s`,
                  "--sway": `${item.sway}px`,
                } as CSSProperties & {
                  "--sway": string;
                }
              }
            >
              {item.emoji}
            </span>
          ))}
        </div>
      )}

      {/* ================= SANTA WITH GIFTS + SPARKLE EFFECTS ================= */}

      <SantaAnimation />

      {/* ================= CHRISTMAS FALL ANIMATION ================= */}

      <style>
        {`
          .christmas-fall-container {
            position: fixed;

            inset: 0;

            width: 100%;
            height: 100vh;

            overflow: hidden;

            pointer-events: none;

            z-index: 10000;
          }

          .christmas-fall-item {
            position: absolute;

            top: -60px;

            display: block;

            user-select: none;

            will-change: transform;

            animation-name: christmasFall;

            animation-timing-function: linear;

            animation-iteration-count: infinite;
          }

          @keyframes christmasFall {
            0% {
              transform:
                translate3d(0, -60px, 0)
                rotate(0deg);
            }

            50% {
              transform:
                translate3d(var(--sway), 50vh, 0)
                rotate(180deg);
            }

            100% {
              transform:
                translate3d(0, 110vh, 0)
                rotate(360deg);
            }
          }

          /* Mobile */

          @media (max-width: 768px) {
            .christmas-fall-item {
              font-size: 16px !important;
            }
          }
        `}
      </style>
    </>
  );
};

export default SnowfallEffect;