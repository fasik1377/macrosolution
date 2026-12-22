"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Gift, Sparkles, X } from "lucide-react";
import { useLang } from "@/components/useLang";

const popupCopy = {
  en: {
    close: "Close holiday message",
    wishes: "Macro Solution wishes you",
    merry: "Merry Christmas",
    newYear: "& Happy New Year",
    message:
      "Thank you for trusting Macro Solution. We wish you, your family and your team a joyful festive season and a prosperous new year.",
    button: "Happy Holidays!",
  },
  fr: {
    close: "Fermer le message de fêtes",
    wishes: "Macro Solution vous souhaite",
    merry: "Joyeux Noël",
    newYear: "& Bonne Année",
    message:
      "Merci de votre confiance envers Macro Solution. Nous vous souhaitons, à vous, à votre famille et à votre équipe, de joyeuses fêtes et une année prospère.",
    button: "Joyeuses fêtes !",
  },
};

// Seasonal decorations: a greeting popup, falling snow and Santa's sleigh flying across the screen.
// Shown only from 1 December to 6 January, so nothing needs to be removed after the holidays.
const POPUP_SEEN_KEY = "macro-christmas-popup-seen";
const SNOWFLAKE_COUNT = 45;

function isHolidaySeason(date: Date) {
  const month = date.getMonth();
  return month === 11 || (month === 0 && date.getDate() <= 6);
}

// Stable pseudo-random value in [0, 1) per snowflake, so renders stay pure and repeatable.
const seeded = (index: number, salt: number) => {
  const value = Math.sin(index * 12.9898 + salt * 78.233) * 43758.5453;
  return value - Math.floor(value);
};

const snowflakes = Array.from({ length: SNOWFLAKE_COUNT }, (_, index) => ({
  id: index,
  left: seeded(index, 1) * 100,
  size: 3 + seeded(index, 2) * 5,
  duration: 9 + seeded(index, 3) * 10,
  delay: -seeded(index, 4) * 20,
  drift: (seeded(index, 5) - 0.5) * 80,
  opacity: 0.45 + seeded(index, 6) * 0.5,
}));

const subscribeNever = () => () => {};

export default function ChristmasEffects() {
  // Uses the visitor's date in the browser; the server render (no visitor date) shows nothing.
  const enabled = useSyncExternalStore(
    subscribeNever,
    () => isHolidaySeason(new Date()),
    () => false
  );
  const [showPopup, setShowPopup] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!enabled) return;

    let seen = false;
    try {
      seen = sessionStorage.getItem(POPUP_SEEN_KEY) === "1";
    } catch {
      // Storage can be blocked (private mode); the popup then simply shows once per page load.
    }
    if (seen) return;

    const timer = window.setTimeout(() => setShowPopup(true), 1500);
    return () => window.clearTimeout(timer);
  }, [enabled]);

  const closePopup = () => {
    setShowPopup(false);
    try {
      sessionStorage.setItem(POPUP_SEEN_KEY, "1");
    } catch {
      // Ignore: see above.
    }
  };

  useEffect(() => {
    if (!showPopup) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closePopup();
    };
    window.addEventListener("keydown", onKeyDown);

    // Lock page scroll while the popup is open. On phones, scrolling the page behind it makes the
    // browser bar show/hide, which resizes the viewport and made the popup jump and flicker.
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      root.style.overflow = previousOverflow;
    };
  }, [showPopup]);

  if (!enabled) return null;

  return (
    <>
      {!reduceMotion && <Snowfall />}
      {!reduceMotion && <FlyingSanta />}
      <AnimatePresence>{showPopup && <ChristmasPopup onClose={closePopup} />}</AnimatePresence>
    </>
  );
}

function Snowfall() {
  return (
    <div aria-hidden="true" data-ms-always-run className="pointer-events-none fixed inset-0 z-[45] overflow-hidden">
      {snowflakes.map((flake) => (
        <span
          key={flake.id}
          className="christmas-snowflake absolute -top-4 rounded-full bg-white"
          style={
            {
              left: `${flake.left}%`,
              width: flake.size,
              height: flake.size,
              opacity: flake.opacity,
              animationDuration: `${flake.duration}s`,
              animationDelay: `${flake.delay}s`,
              "--snow-drift": `${flake.drift}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}

function FlyingSanta() {
  return (
    <div aria-hidden="true" data-ms-always-run className="pointer-events-none fixed inset-x-0 top-[22%] z-40 overflow-hidden">
      <motion.div
        initial={{ transform: "translateX(-40vw)" }}
        animate={{ transform: ["translateX(-40vw)", "translateX(120vw)"] }}
        transition={{ duration: 14, ease: "linear", repeat: Infinity, repeatDelay: 16, delay: 3 }}
        className="w-[220px] md:w-[340px]"
      >
        <motion.div
          animate={{ y: [0, -18, 0, 10, 0], rotate: [-2, 2, -2] }}
          transition={{ duration: 3, ease: "easeInOut", repeat: Infinity }}
        >
          <SantaSleigh />
        </motion.div>
      </motion.div>
    </div>
  );
}

function Reindeer({ x, leader = false }: { x: number; leader?: boolean }) {
  const legSwing = { rotate: [18, -18, 18] };
  const legTransition = { duration: 0.6, ease: "easeInOut" as const, repeat: Infinity };

  return (
    <g transform={`translate(${x} 0)`}>
      {/* Antlers */}
      <path d="M62 22 l-6 -12 M62 22 l4 -13 M58 15 l-6 -2 M64 14 l5 -4" stroke="#7c4a1e" strokeWidth="3" strokeLinecap="round" fill="none" />
      {/* Legs (galloping) */}
      {[14, 22, 40, 48].map((legX, index) => (
        <motion.line
          key={legX}
          x1={legX}
          y1={46}
          x2={legX}
          y2={64}
          stroke="#6b3f17"
          strokeWidth="4"
          strokeLinecap="round"
          style={{ originX: `${legX}px`, originY: "46px" }}
          animate={legSwing}
          transition={{ ...legTransition, delay: index % 2 === 0 ? 0 : 0.3 }}
        />
      ))}
      {/* Body, neck and head */}
      <ellipse cx="32" cy="40" rx="24" ry="11" fill="#a0612b" />
      <path d="M50 36 L58 24 L64 28 L56 40 Z" fill="#a0612b" />
      <ellipse cx="64" cy="25" rx="9" ry="7" fill="#b06d33" />
      <circle cx="66" cy="23" r="1.6" fill="#1f1f1f" />
      <circle cx="73" cy="26" r={leader ? 3.6 : 2.4} fill={leader ? "#ef2b2b" : "#3b2412"} />
      {/* Tail and harness */}
      <circle cx="9" cy="35" r="4" fill="#f5e6d3" />
      <rect x="24" y="31" width="5" height="18" rx="2" fill="#c0262d" />
      <circle cx="26.5" cy="51" r="2.6" fill="#f6c343" />
    </g>
  );
}

function SantaSleigh() {
  return (
    <svg viewBox="0 0 360 120" className="h-auto w-full drop-shadow-[0_10px_18px_rgba(0,0,0,0.35)]">
      {/* Reins from the sleigh to the reindeer */}
      <path d="M150 62 C 190 50, 210 46, 238 42 M238 42 C 260 40, 280 38, 300 40" stroke="#f6c343" strokeWidth="2" fill="none" />

      {/* Sleigh */}
      <path d="M20 58 H118 Q140 58 146 40 L156 40 Q152 82 112 86 H38 Q22 86 20 70 Z" fill="#d42a32" />
      <path d="M26 64 H112" stroke="#f6c343" strokeWidth="3" />
      <path d="M14 98 H128 Q150 98 156 84" stroke="#f6c343" strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M40 86 V98 M104 86 V98" stroke="#f6c343" strokeWidth="4" />

      {/* Gift sack */}
      <path d="M24 60 Q18 30 40 22 Q58 18 60 40 L58 60 Z" fill="#8b5a2b" />
      <path d="M36 24 Q42 16 50 22" stroke="#5c3a17" strokeWidth="3" fill="none" />
      <rect x="44" y="40" width="14" height="14" rx="2" fill="#1fa35c" />
      <rect x="49.5" y="40" width="3" height="14" fill="#f6c343" />

      {/* Santa */}
      <ellipse cx="92" cy="52" rx="22" ry="18" fill="#d42a32" />
      <rect x="70" y="54" width="44" height="6" fill="#1f1f1f" />
      <rect x="88" y="53" width="8" height="8" rx="1.5" fill="#f6c343" />
      <circle cx="100" cy="28" r="12" fill="#f3c8a5" />
      <path d="M88 30 Q100 52 112 30 Q106 36 100 34 Q94 36 88 30 Z" fill="#ffffff" />
      <circle cx="104" cy="25" r="1.6" fill="#1f1f1f" />
      <circle cx="108" cy="29" r="2.4" fill="#e9967a" />
      <path d="M88 22 Q98 0 120 12 L112 20 Z" fill="#d42a32" />
      <rect x="86" y="18" width="28" height="6" rx="3" fill="#ffffff" />
      <circle cx="121" cy="12" r="4.5" fill="#ffffff" />
      {/* Waving arm */}
      <motion.g
        style={{ originX: "106px", originY: "46px" }}
        animate={{ rotate: [0, -25, 0] }}
        transition={{ duration: 1.2, ease: "easeInOut", repeat: Infinity }}
      >
        <path d="M106 46 L122 30" stroke="#d42a32" strokeWidth="8" strokeLinecap="round" />
        <circle cx="123" cy="28" r="5" fill="#ffffff" />
      </motion.g>

      {/* Reindeer team, leader with the red nose */}
      <Reindeer x={200} />
      <Reindeer x={270} leader />
    </svg>
  );
}

// Deterministic decoration data for the popup (keeps renders pure).
const cardSnow = Array.from({ length: 18 }, (_, index) => ({
  id: index,
  left: seeded(index, 11) * 100,
  size: 2 + seeded(index, 12) * 4,
  duration: 6 + seeded(index, 13) * 6,
  delay: -seeded(index, 14) * 12,
  drift: (seeded(index, 15) - 0.5) * 60,
  opacity: 0.35 + seeded(index, 16) * 0.5,
}));

const confettiColors = ["#f6c343", "#ffffff", "#22c55e", "#fde68a", "#fca5a5"];
const confetti = Array.from({ length: 30 }, (_, index) => {
  const angle = (index / 30) * Math.PI * 2 + seeded(index, 21) * 0.4;
  const distance = 140 + seeded(index, 22) * 160;
  return {
    id: index,
    x: Math.cos(angle) * distance,
    y: Math.sin(angle) * distance - 60,
    rotate: (seeded(index, 23) - 0.5) * 720,
    color: confettiColors[index % confettiColors.length],
    round: index % 3 === 0,
    delay: 0.35 + seeded(index, 24) * 0.15,
  };
});

const ornaments = [
  { left: "12%", length: 34, color: "from-[#fde68a] to-[#d4a017]", size: 22, delay: 0 },
  { left: "30%", length: 56, color: "from-white to-[#e5e7eb]", size: 16, delay: -0.8 },
  { left: "64%", length: 44, color: "from-[#86efac] to-[#15803d]", size: 18, delay: -1.6 },
  { left: "79%", length: 28, color: "from-[#fde68a] to-[#d4a017]", size: 20, delay: -2.4 },
];

const sparkles = [
  { left: "8%", top: "38%", delay: 0 },
  { left: "90%", top: "30%", delay: -0.7 },
  { left: "16%", top: "72%", delay: -1.4 },
  { left: "84%", top: "66%", delay: -2.1 },
  { left: "50%", top: "8%", delay: -0.35 },
];

function ChristmasPopup({ onClose }: { onClose: () => void }) {
  const reduceMotion = useReducedMotion();
  const lang = useLang();
  const t = popupCopy[lang];
  const today = new Date();
  const newYear = today.getMonth() === 11 ? today.getFullYear() + 1 : today.getFullYear();

  return (
    <motion.div
      data-ms-always-run
      className="fixed inset-0 z-[100] overflow-hidden bg-[radial-gradient(circle_at_50%_40%,rgba(127,10,18,0.72),rgba(8,4,24,0.92))] md:bg-[radial-gradient(circle_at_50%_40%,rgba(127,10,18,0.55),rgba(8,4,24,0.88))] md:backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      {/* Confetti burst (plays once). Its own clipped layer, so it never makes the page or popup scroll. */}
      {!reduceMotion && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1] overflow-hidden">
          <div className="absolute left-1/2 top-1/2">
            {confetti.map((piece) => (
              <motion.span
                key={piece.id}
                className={`absolute block ${piece.round ? "h-2.5 w-2.5 rounded-full" : "h-3 w-1.5 rounded-sm"}`}
                style={{ backgroundColor: piece.color }}
                initial={{ x: 0, y: 0, opacity: 0, scale: 0.4, rotate: 0 }}
                animate={{ x: piece.x, y: [0, piece.y, piece.y + 120], opacity: [0, 1, 1, 0], scale: 1, rotate: piece.rotate }}
                transition={{ duration: 1.8, delay: piece.delay, ease: "easeOut", times: [0, 0.15, 0.7, 1] }}
              />
            ))}
          </div>
        </div>
      )}

      {/* Scrolls on very short screens (small phones, landscape) instead of cutting off the card. */}
      <div className="absolute inset-0 overflow-y-auto overscroll-contain">
        <div className="flex min-h-full items-center justify-center px-3 py-6 sm:p-6">
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="christmas-popup-title"
        initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.7, y: 60 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 24 }}
        transition={{ type: "spring", stiffness: 170, damping: 18 }}
        onClick={(event) => event.stopPropagation()}
        className="relative w-full max-w-[min(32rem,100%)]"
      >
        {/* Gold border: a solid gold base, so the border is always complete. On larger screens a light
            sweeps around it (same idea as the logo ring in the header). On phones the card is tall and
            narrow, and a spinning square layer kept missing its top/bottom edges, which made the border
            blink on and off, so phones keep the static gold border.
            translateZ(0) gives the rounded clip its own layer: stops corner flicker on mobile browsers. */}
        <div className="relative overflow-hidden rounded-[1.8rem] bg-[linear-gradient(135deg,#f6c343,#fff3c4_35%,#e6a817_65%,#f6c343)] p-[2px] shadow-[0_30px_80px_rgba(120,0,10,0.55)] [transform:translateZ(0)] sm:rounded-[2.2rem]">
          <span
            aria-hidden="true"
            className="ms-anim absolute left-1/2 top-1/2 hidden aspect-square w-[190%] -translate-x-1/2 -translate-y-1/2 bg-[conic-gradient(from_0deg,#f6c343,rgba(246,195,67,0)_25%,#fff3c4_45%,rgba(246,195,67,0)_70%,#f6c343)] will-change-transform sm:block"
            style={{ animationName: "ms-spin", animationDuration: "5s", animationTimingFunction: "linear" }}
          />

          <div className="relative overflow-hidden rounded-[1.7rem] bg-[radial-gradient(circle_at_50%_0%,#e3303b_0%,#b3121b_42%,#6e0910_100%)] px-5 pb-7 pt-12 text-center text-white [transform:translateZ(0)] sm:rounded-[2.1rem] sm:px-7 sm:pb-8 sm:pt-14 md:px-10">
            {/* Slowly turning light rays */}
            <span
              aria-hidden="true"
              className="ms-anim absolute left-1/2 top-[-60%] aspect-square w-[180%] -translate-x-1/2 bg-[repeating-conic-gradient(from_0deg,rgba(255,255,255,0.07)_0deg_8deg,transparent_8deg_18deg)] [mask-image:radial-gradient(circle,black_20%,transparent_62%)]"
              style={{ animationName: "ms-spin", animationDuration: "60s", animationTimingFunction: "linear" }}
            />

            {/* Gentle snow inside the card */}
            {!reduceMotion &&
              cardSnow.map((flake) => (
                <span
                  key={flake.id}
                  aria-hidden="true"
                  className="absolute top-0 rounded-full bg-white"
                  style={
                    {
                      left: `${flake.left}%`,
                      width: flake.size,
                      height: flake.size,
                      opacity: flake.opacity,
                      animation: `xmas-card-snow ${flake.duration}s linear ${flake.delay}s infinite`,
                      "--snow-drift": `${flake.drift}px`,
                    } as React.CSSProperties
                  }
                />
              ))}

            {/* Hanging ornaments */}
            {ornaments.map((ornament) => (
              <span
                key={ornament.left}
                aria-hidden="true"
                className="absolute top-0 flex origin-top flex-col items-center"
                style={{ left: ornament.left, animation: reduceMotion ? undefined : `xmas-swing 3.2s ease-in-out ${ornament.delay}s infinite` }}
              >
                <span className="w-px bg-[#f6c343]/70" style={{ height: ornament.length }} />
                <span className="h-1.5 w-2 rounded-sm bg-[#f6c343]" />
                <span
                  className={`rounded-full bg-gradient-to-br ${ornament.color} shadow-[0_6px_16px_rgba(0,0,0,0.35),inset_-3px_-4px_6px_rgba(0,0,0,0.18)]`}
                  style={{ width: ornament.size, height: ornament.size }}
                >
                  <span className="ml-[22%] mt-[18%] block h-[30%] w-[30%] rounded-full bg-white/70" />
                </span>
              </span>
            ))}

            {/* Twinkling sparkles */}
            {sparkles.map((sparkle, index) => (
              <Sparkles
                key={index}
                aria-hidden="true"
                size={14}
                // The two lower sparkles sit on the message text on narrow phones: show them from sm up.
                className={`absolute text-[#fde68a] ${index === 2 || index === 3 ? "hidden sm:block" : ""}`}
                style={{ left: sparkle.left, top: sparkle.top, animation: reduceMotion ? undefined : `xmas-twinkle 2.4s ease-in-out ${sparkle.delay}s infinite` }}
              />
            ))}

            <button
              type="button"
              onClick={onClose}
              aria-label={t.close}
              className="absolute right-3 top-3 z-20 rounded-full sm:right-4 sm:top-4 bg-black/20 p-2 text-white/85 transition hover:rotate-90 hover:bg-black/35 hover:text-white"
            >
              <X size={18} />
            </button>

            <div className="relative z-10">
              {/* Company badge */}
              <motion.div
                initial={reduceMotion ? false : { scale: 0, rotate: -120 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 200, damping: 14, delay: 0.25 }}
                className="relative mx-auto grid h-16 w-16 place-items-center sm:h-20 sm:w-20"
              >
                <span aria-hidden="true" className="absolute -inset-3 rounded-full bg-[radial-gradient(circle,rgba(246,195,67,0.55),transparent_70%)] blur-md" />
                <span className="relative grid h-full w-full place-items-center rounded-full bg-white shadow-[0_0_0_3px_#f6c343,0_14px_30px_rgba(0,0,0,0.35)]">
                  <Image src="/logo-mark.png" alt="Macro Solution" width={72} height={72} className="h-[90%] w-[90%] object-contain" />
                </span>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45 }}
                className="mt-4 text-[11px] font-bold uppercase tracking-[0.25em] text-[#fde68a] sm:mt-5 sm:text-xs sm:tracking-[0.35em]"
              >
                {t.wishes}
              </motion.p>

              <h2 id="christmas-popup-title" className="mt-3">
                <motion.span
                  initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ type: "spring", stiffness: 180, damping: 14, delay: 0.55 }}
                  className="xmas-gold-text block font-serif text-[2.6rem] font-bold italic leading-[1.1] drop-shadow-[0_4px_12px_rgba(0,0,0,0.25)] min-[400px]:text-5xl md:text-6xl"
                >
                  {t.merry}
                </motion.span>
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  className="mt-3 block text-base font-semibold uppercase tracking-[0.18em] text-white/90 sm:text-lg sm:tracking-[0.25em]"
                >
                  {t.newYear}
                </motion.span>
                <span className="mt-3 flex justify-center gap-1.5 [perspective:600px] sm:gap-2" aria-label={String(newYear)}>
                  {String(newYear)
                    .split("")
                    .map((digit, index) => (
                      <motion.span
                        key={index}
                        aria-hidden="true"
                        initial={reduceMotion ? false : { rotateX: -90, opacity: 0 }}
                        animate={{ rotateX: 0, opacity: 1 }}
                        transition={{ type: "spring", stiffness: 160, damping: 12, delay: 0.95 + index * 0.12 }}
                        className="grid h-12 w-9 place-items-center rounded-lg border border-[#f6c343]/50 bg-black/25 text-2xl font-extrabold sm:h-14 sm:w-11 sm:rounded-xl sm:text-3xl text-[#fde68a] shadow-[inset_0_1px_0_rgba(255,255,255,0.15),0_8px_20px_rgba(0,0,0,0.25)]"
                      >
                        {digit}
                      </motion.span>
                    ))}
                </span>
              </h2>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4 }}
                className="mx-auto mt-5 max-w-sm text-sm leading-6 text-white/85 sm:mt-6 sm:text-base sm:leading-7"
              >
                {t.message}
              </motion.p>

              <motion.button
                type="button"
                onClick={onClose}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: "spring", stiffness: 220, damping: 15, delay: 1.6 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#f6c343] to-[#fde68a] px-8 py-3.5 font-bold sm:mt-7 sm:w-auto text-[#7a0a12] shadow-[0_12px_30px_rgba(0,0,0,0.3)]"
              >
                <Gift size={18} /> {t.button}
              </motion.button>
            </div>
          </div>
        </div>
      </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
