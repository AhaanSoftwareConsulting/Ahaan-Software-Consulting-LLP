import { useEffect, useMemo, useRef } from "react";
import type { CSSProperties } from "react";
import Snowfall from "react-snowfall";

/* ================= CHRISTMAS ITEMS ================= */

const CHRISTMAS_ITEMS = [
  "🎁",
  "🎄",
  "🎁",
  "⭐",
  "🔔",
  "🎄",
  "✨",
  "❄️",
];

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
}

/* ================= REINDEER ================= */

const Deer = ({
  x,
  lead,
  delay,
}: {
  x: number;
  lead?: boolean;
  delay: string;
}) => (
  <g transform={`translate(${x} 14)`}>
    <circle cx="9" cy="52" r="3.5" fill="#A1764F" />

    {/* Animated Legs */}

    <rect
      className="santa-leg santa-leg-a"
      style={{ animationDelay: delay }}
      x="14"
      y="62"
      width="4.5"
      height="20"
      rx="2.2"
      fill="#5D4037"
    />

    <rect
      className="santa-leg santa-leg-b"
      style={{ animationDelay: delay }}
      x="21"
      y="62"
      width="4.5"
      height="20"
      rx="2.2"
      fill="#5D4037"
    />

    <rect
      className="santa-leg santa-leg-b"
      style={{ animationDelay: delay }}
      x="40"
      y="62"
      width="4.5"
      height="20"
      rx="2.2"
      fill="#5D4037"
    />

    <rect
      className="santa-leg santa-leg-a"
      style={{ animationDelay: delay }}
      x="47"
      y="62"
      width="4.5"
      height="20"
      rx="2.2"
      fill="#5D4037"
    />

    {/* Body */}

    <ellipse
      cx="30"
      cy="56"
      rx="22"
      ry="11"
      fill="#8B5E3C"
    />

    <path
      d="M42 50 54 34 62 40 52 60Z"
      fill="#8B5E3C"
    />

    <ellipse
      cx="62"
      cy="37"
      rx="9"
      ry="6"
      transform="rotate(25 62 37)"
      fill="#8B5E3C"
    />

    {/* Ear */}

    <ellipse
      cx="56"
      cy="31"
      rx="2"
      ry="4"
      transform="rotate(-30 56 31)"
      fill="#6D4C41"
    />

    {/* Antlers */}

    <path
      d="M60 31 57 18M58 23 52 19M59 27 65 21"
      stroke="#5D4037"
      strokeWidth="2"
      strokeLinecap="round"
      fill="none"
    />

    {/* Eye */}

    <circle
      cx="63.5"
      cy="35.5"
      r="1.3"
      fill="#1b1b1b"
    />

    {/* Nose */}

    <circle
      cx="70"
      cy="41"
      r="3.3"
      fill={lead ? "#FF2D2D" : "#3E2723"}
      className={lead ? "santa-nose" : undefined}
    />

    {/* Body Decoration */}

    <path
      d="M27 46Q31 56 35 66"
      stroke="#FFD54F"
      strokeWidth="1.8"
      fill="none"
    />
  </g>
);

/* ================= SANTA SLEIGH ================= */

const SantaSleigh = () => (
  <svg
    viewBox="0 0 310 110"
    className="santa-sleigh-svg"
    aria-hidden="true"
  >
    {/* Reindeer Harness */}

    <path
      d="M116 66 168 70M185 70 232 70"
      stroke="#C48A18"
      strokeWidth="1.3"
      fill="none"
    />

    {/* Reindeers */}

    <Deer x={140} delay="-0.2s" />
    <Deer x={218} lead delay="0s" />

    {/* Gift Bag */}

    <rect
      x="20"
      y="30"
      width="12"
      height="12"
      rx="1.5"
      fill="#1E88E5"
    />

    <rect
      x="25"
      y="30"
      width="2.5"
      height="12"
      fill="#fff"
    />

    {/* Santa Sack */}

    <path
      d="M17 66Q8 40 28 38Q42 40 38 66Z"
      fill="#8D5A2B"
    />

    {/* Santa Body */}

    <ellipse
      cx="66"
      cy="56"
      rx="15"
      ry="14"
      fill="#D32F2F"
    />

    <rect
      x="52"
      y="58"
      width="28"
      height="4"
      fill="#222"
    />

    <rect
      x="62"
      y="57"
      width="7"
      height="6"
      fill="#FFD54F"
    />

    {/* Santa Face */}

    <circle
      cx="66"
      cy="35"
      r="8.5"
      fill="#F4C7A1"
    />

    <circle cx="63" cy="34" r="1" fill="#333" />
    <circle cx="69" cy="34" r="1" fill="#333" />

    <circle
      cx="66"
      cy="37"
      r="1.6"
      fill="#E8A07A"
    />

    {/* Beard */}

    <path
      d="M57.5 37Q66 58 74.5 37Q66 43 57.5 37Z"
      fill="#fff"
    />

    {/* Santa Hat */}

    <path
      d="M57 31Q58 14 72 14Q80 14 83 24Q76 22 75 31Z"
      fill="#D32F2F"
    />

    <rect
      x="55.5"
      y="28.5"
      width="21"
      height="5"
      rx="2.5"
      fill="#fff"
    />

    <circle
      cx="83"
      cy="25"
      r="4"
      fill="#fff"
    />

    {/* Waving Hand */}

    <g className="santa-arm">
      <path
        d="M74 52 92 44"
        stroke="#D32F2F"
        strokeWidth="6"
        strokeLinecap="round"
      />

      <circle
        cx="94"
        cy="43"
        r="3.2"
        fill="#fff"
      />
    </g>

    {/* Sleigh */}

    <path
      d="M22 60H114Q120 60 118 68Q112 92 90 92H38Q20 90 22 60Z"
      fill="#B71C1C"
    />

    <rect
      x="22"
      y="58"
      width="94"
      height="4"
      rx="2"
      fill="#FFD54F"
    />

    <path
      d="M25 72H114"
      stroke="#FFD54F"
      strokeWidth="2.5"
    />

    {/* Sleigh Runners */}

    <path
      d="M44 92V100M90 92V100"
      stroke="#FFD54F"
      strokeWidth="2.5"
    />

    <path
      d="M8 96Q8 103 16 103H110Q124 103 122 90"
      stroke="#C48A18"
      strokeWidth="3.5"
      fill="none"
      strokeLinecap="round"
    />

    <circle
      cx="118"
      cy="58"
      r="3"
      fill="#FFE08A"
    />
  </svg>
);

/* ================= SANTA + GIFT ANIMATION ================= */

const SantaAnimation = () => {
  const santaRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const santa = santaRef.current;
    const canvas = canvasRef.current;

    if (!santa || !canvas) return;

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;

    let animationFrame = 0;
    let lastTime = 0;
    let elapsed = 0;
    let lastGiftTime = 0;

    const FLIGHT_DURATION = 16;
    const WAVE_HEIGHT = 75;

    const SANTA_WIDTH =
      window.innerWidth <= 768 ? 155 : 210;

    const gifts: FallingGift[] = [];

    /* ================= RESIZE ================= */

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;

      const dpr = Math.min(
        window.devicePixelRatio || 1,
        2
      );

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    window.addEventListener("resize", resize);

    /* ================= CREATE GIFT ================= */

    const createGift = (x: number, y: number) => {
      const colors: [string, string][] = [
        ["#D32F2F", "#FFD54F"],
        ["#1E88E5", "#FFFFFF"],
        ["#43A047", "#FFD54F"],
        ["#8E24AA", "#FFE082"],
        ["#F57C00", "#FFFFFF"],
      ];

      const selected =
        colors[Math.floor(Math.random() * colors.length)];

      gifts.push({
        x,
        y,

        vx: Math.random() * 55 - 27,
        vy: 20 + Math.random() * 35,

        rotation: Math.random() * Math.PI,
        rotationSpeed: Math.random() * 5 - 2.5,

        size: 13 + Math.random() * 9,

        color: selected[0],
        ribbon: selected[1],
      });
    };

    /* ================= DRAW GIFT ================= */

    const drawGift = (gift: FallingGift) => {
      const size = gift.size;

      ctx.save();

      ctx.translate(gift.x, gift.y);
      ctx.rotate(gift.rotation);

      // Shadow

      ctx.globalAlpha *= 0.15;
      ctx.fillStyle = "#000";

      ctx.fillRect(
        -size / 2 + 2,
        -size / 2 + 4,
        size,
        size
      );

      // Gift Body

      ctx.globalAlpha = 1;

      ctx.fillStyle = gift.color;

      ctx.fillRect(
        -size / 2,
        -size / 2 + size * 0.15,
        size,
        size * 0.85
      );

      // Gift Lid

      ctx.fillRect(
        -size * 0.58,
        -size / 2,
        size * 1.16,
        size * 0.25
      );

      // Ribbon

      ctx.fillStyle = gift.ribbon;

      ctx.fillRect(
        -size * 0.09,
        -size / 2,
        size * 0.18,
        size
      );

      // Ribbon Bow

      ctx.beginPath();

      ctx.ellipse(
        -size * 0.17,
        -size * 0.52,
        size * 0.17,
        size * 0.12,
        -0.5,
        0,
        Math.PI * 2
      );

      ctx.ellipse(
        size * 0.17,
        -size * 0.52,
        size * 0.17,
        size * 0.12,
        0.5,
        0,
        Math.PI * 2
      );

      ctx.fill();

      ctx.restore();
    };

    /* ================= ANIMATION LOOP ================= */

    const animate = (now: number) => {
      if (!lastTime) lastTime = now;

      const dt = Math.min(
        (now - lastTime) / 1000,
        0.04
      );

      lastTime = now;
      elapsed += dt;

      /*
       * Santa Flight Progress
       */

      const progress =
        (elapsed % FLIGHT_DURATION) / FLIGHT_DURATION;

      /*
       * Left to Right Movement
       */

      const startX = -SANTA_WIDTH - 30;
      const endX = width + 30;

      const santaX =
        startX + (endX - startX) * progress;

      /*
       * Wave Movement
       * Screen Middle
       */

      const centerY = height * 0.50;

      const waveY =
        Math.sin(progress * Math.PI * 4) * WAVE_HEIGHT;

      const santaY = centerY + waveY;

      /*
       * Slight Rotation
       */

      const rotation =
        Math.cos(progress * Math.PI * 4) * 3;

      /*
       * Update Santa Position
       */

      santa.style.transform = `
        translate3d(
          ${santaX}px,
          ${santaY}px,
          0
        )
        translateY(-50%)
        rotate(${rotation}deg)
      `;

      /*
       * Drop Gifts
       */

      if (
        santaX > 0 &&
        santaX < width &&
        elapsed - lastGiftTime >= 1.15
      ) {
        // Approximate gift release point
        // from Santa's sleigh.

        const giftX =
          santaX + SANTA_WIDTH * 0.27;

        const giftY =
          santaY + SANTA_WIDTH * 0.27;

        createGift(giftX, giftY);

        lastGiftTime = elapsed;
      }

      /*
       * Clear Canvas
       */

      ctx.clearRect(0, 0, width, height);

      /*
       * Update and Draw Falling Gifts
       */

      for (let i = gifts.length - 1; i >= 0; i--) {
        const gift = gifts[i];

        gift.x += gift.vx * dt;
        gift.y += gift.vy * dt;

        // Gravity

        gift.vy += 125 * dt;

        // Rotation

        gift.rotation += gift.rotationSpeed * dt;

        // Remove outside screen

        if (gift.y > height + 60) {
          gifts.splice(i, 1);
          continue;
        }

        // Fade near bottom

        const alpha = Math.min(
          1,
          Math.max(0, (height + 30 - gift.y) / 100)
        );

        ctx.globalAlpha = alpha;

        drawGift(gift);
      }

      ctx.globalAlpha = 1;

      animationFrame =
        requestAnimationFrame(animate);
    };

    animationFrame =
      requestAnimationFrame(animate);

    /* ================= CLEANUP ================= */

    return () => {
      cancelAnimationFrame(animationFrame);

      window.removeEventListener(
        "resize",
        resize
      );
    };
  }, []);

  return (
    <>
      {/* Santa Flight */}

      <div
        ref={santaRef}
        className="santa-flight"
        aria-hidden="true"
      >
        <SantaSleigh />
      </div>

      {/* Falling Gifts */}

      <canvas
        ref={canvasRef}
        className="santa-gift-canvas"
        aria-hidden="true"
      />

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

          /* ================= REINDEER LEGS ================= */

          .santa-leg {
            transform-box: fill-box;
            transform-origin: 50% 0%;

            animation:
              santaGallop 0.42s ease-in-out infinite alternate;
          }

          .santa-leg-b {
            animation-direction: alternate-reverse;
          }

          @keyframes santaGallop {
            from {
              transform: rotate(-30deg);
            }

            to {
              transform: rotate(30deg);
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
          }

          /* ================= REDUCED MOTION ================= */

          @media (prefers-reduced-motion: reduce) {
            .santa-flight,
            .santa-leg,
            .santa-arm,
            .santa-nose {
              animation: none !important;
            }
          }
        `}
      </style>
    </>
  );
};

/* ================= MAIN SNOWFALL EFFECT ================= */

const SnowfallEffect = () => {
  const fallingItems = useMemo<FallingItem[]>(
    () =>
      Array.from({ length: 8 }, (_, i) => ({
        id: i,
        emoji: CHRISTMAS_ITEMS[i],

        left:
          i === 0
            ? 50
            : Math.random() * 100,

        duration:
          i === 0
            ? 14
            : 12 + Math.random() * 10,

        delay: Math.random() * 15,

        size:
          i === 0
            ? 42
            : 20 + Math.random() * 12,

        sway:
          i === 0
            ? 5
            : Math.random() * 60 - 30,
      })),
    []
  );

  return (
    <>
      {/* ================= ICE BLUE SNOWFALL ================= */}

      <Snowfall
        color="#A9D5F0"
        snowflakeCount={35}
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
        snowflakeCount={8}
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
        snowflakeCount={4}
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

      {/* ================= SANTA WITH GIFTS ================= */}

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
              font-size: 18px !important;
            }
          }

          /* Reduced Motion */

          @media (prefers-reduced-motion: reduce) {
            .christmas-fall-container {
              display: none;
            }
          }
        `}
      </style>
    </>
  );
};

export default SnowfallEffect;