"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Gift, Sparkles, X } from "lucide-react";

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
    return () => window.removeEventListener("keydown", onKeyDown);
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
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[45] overflow-hidden">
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
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-[22%] z-40 overflow-hidden">
      <motion.div
        initial={{ x: "-40vw" }}
        animate={{ transform: ["translateX(120vw)"] }}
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

function ChristmasPopup({ onClose }: { onClose: () => void }) {
  const today = new Date();
  const newYear = today.getMonth() === 11 ? today.getFullYear() + 1 : today.getFullYear();

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#020a4a]/70 p-4 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="christmas-popup-title"
        initial={{ opacity: 0, scale: 0.85, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ type: "spring", stiffness: 220, damping: 20 }}
        onClick={(event) => event.stopPropagation()}
        className="relative w-full max-w-md overflow-hidden rounded-[2rem] border border-white/15 bg-gradient-to-br from-[#0b1fd1] via-[#0a1690] to-[#06104f] p-8 text-center text-white shadow-[0_30px_100px_rgba(0,0,0,0.45)]"
      >
        {/* Festive lights along the top */}
        <div aria-hidden="true" className="absolute inset-x-0 top-0 flex justify-around px-4">
          {["#ef4444", "#facc15", "#22c55e", "#38bdf8", "#ef4444", "#facc15", "#22c55e"].map((color, index) => (
            <motion.span
              key={index}
              className="mt-3 h-3 w-3 rounded-full"
              style={{ backgroundColor: color, boxShadow: `0 0 12px ${color}` }}
              animate={{ opacity: [1, 0.35, 1] }}
              transition={{ duration: 1.2, repeat: Infinity, delay: index * 0.18 }}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close Christmas message"
          className="absolute right-4 top-8 rounded-full bg-white/10 p-2 text-white/80 transition hover:bg-white/20 hover:text-white"
        >
          <X size={18} />
        </button>

        <motion.div
          className="mx-auto mt-6 w-40"
          animate={{ transform: ["translateY(0px)", "translateY(-8px)", "translateY(0px)"] }}
          transition={{ duration: 2.4, ease: "easeInOut", repeat: Infinity }}
        >
          <svg viewBox="0 0 120 130" aria-hidden="true" className="h-auto w-full">
            <motion.path
              d="M60 4 L64 14 L75 14 L66 21 L69 32 L60 25 L51 32 L54 21 L45 14 L56 14 Z"
              fill="#facc15"
              animate={{ scale: [1, 1.15, 1] }}
              style={{ originX: "60px", originY: "18px" }}
              transition={{ duration: 1.6, repeat: Infinity }}
            />
            <path d="M60 28 L92 70 H76 L102 104 H18 L44 70 H28 Z" fill="#16a34a" />
            <path d="M60 28 L92 70 H76 L102 104 H60 Z" fill="#15803d" />
            <rect x="52" y="104" width="16" height="16" rx="2" fill="#7c4a1e" />
            {[
              [50, 58, "#ef4444"],
              [70, 76, "#facc15"],
              [44, 86, "#38bdf8"],
              [78, 94, "#ef4444"],
              [60, 96, "#f472b6"],
            ].map(([cx, cy, color], index) => (
              <motion.circle
                key={index}
                cx={cx}
                cy={cy}
                r="4.5"
                fill={color as string}
                animate={{ opacity: [1, 0.4, 1] }}
                transition={{ duration: 1, repeat: Infinity, delay: index * 0.2 }}
              />
            ))}
          </svg>
        </motion.div>

        <p className="mt-4 flex items-center justify-center gap-2 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-200">
          <Sparkles size={16} /> Season&apos;s Greetings
        </p>
        <h2 id="christmas-popup-title" className="mt-3 text-3xl font-bold">
          Merry Christmas &amp; Happy New Year {newYear}!
        </h2>
        <p className="mt-4 leading-7 text-white/80">
          Thank you for trusting Macro Solution. We wish you, your family and your team a joyful festive season and a
          prosperous new year.
        </p>

        <button
          type="button"
          onClick={onClose}
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#d42a32] px-7 py-3 font-bold text-white shadow-[0_10px_30px_rgba(212,42,50,0.45)] transition hover:bg-[#b91f27]"
        >
          <Gift size={18} /> Happy Holidays!
        </button>
      </motion.div>
    </motion.div>
  );
}
