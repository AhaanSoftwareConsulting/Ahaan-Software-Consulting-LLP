
import { useMemo } from "react";
import type { CSSProperties } from "react";
import Snowfall from "react-snowfall";

const CHRISTMAS_ITEMS = [
  "🎅",
  "🎄",
  "🎁",
  "⭐",
  "🔔",
  "🦌",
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

const SnowfallEffect = () => {
  const fallingItems = useMemo<FallingItem[]>(
    () =>
      Array.from({ length: 8 }, (_, i) => ({
        id: i,
        emoji: CHRISTMAS_ITEMS[i],
        left: i === 0 ? 50 : Math.random() * 100,
        duration: i === 0 ? 14 : 12 + Math.random() * 10,
        delay: Math.random() * 15,
        size: i === 0 ? 42 : 20 + Math.random() * 12,
        sway: i === 0 ? 5 : Math.random() * 60 - 30,
      })),
    []
  );

  return (
    <>
      {/* Ice Blue Snowfall */}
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

      {/* Champagne Gold Snowfall */}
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

      {/* Christmas Red Snowfall */}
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

      {/* Christmas Falling Decorations */}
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
              } as CSSProperties & { "--sway": string }
            }
          >
            {item.emoji}
          </span>
        ))}
      </div>

      {/* Christmas Animation */}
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
              transform: translate3d(0, -60px, 0) rotate(0deg);
            }

            50% {
              transform: translate3d(var(--sway), 50vh, 0)
                rotate(180deg);
            }

            100% {
              transform: translate3d(0, 110vh, 0)
                rotate(360deg);
            }
          }

          @media (max-width: 768px) {
            .christmas-fall-item {
              font-size: 18px !important;
            }
          }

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
