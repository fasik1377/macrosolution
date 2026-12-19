"use client";

import { useRef, type CSSProperties } from "react";

import { usePauseWhenOffscreen } from "@/components/usePauseWhenOffscreen";

type DataNetworkBackgroundProps = {
  className?: string;
  variant?: "dark" | "light";
};

const nodes = [
  { className: "left-[6%] top-[10%] h-2.5 w-2.5" },
  { className: "left-[16%] top-[34%] h-2 w-2" },
  { className: "left-[31%] top-[18%] h-3 w-3" },
  { className: "left-[46%] top-[44%] h-2.5 w-2.5" },
  { className: "left-[61%] top-[16%] h-2 w-2" },
  { className: "left-[76%] top-[36%] h-3 w-3" },
  { className: "left-[88%] top-[14%] h-2 w-2" },
  { className: "left-[80%] top-[72%] h-2.5 w-2.5" },
  { className: "left-[58%] top-[78%] h-2 w-2" },
  { className: "left-[28%] top-[74%] h-2.5 w-2.5" },
  { className: "left-[10%] top-[68%] h-2 w-2" },
  { className: "left-[22%] top-[86%] h-2 w-2" },
  { className: "left-[68%] top-[88%] h-2.5 w-2.5" },
  { className: "left-[92%] top-[58%] h-2 w-2" },
];

const lines = [
  "left-[8%] top-[12%] w-[18%] rotate-[16deg]",
  "left-[18%] top-[28%] w-[18%] rotate-[-12deg]",
  "left-[30%] top-[23%] w-[20%] rotate-[24deg]",
  "left-[45%] top-[34%] w-[18%] rotate-[-18deg]",
  "left-[58%] top-[18%] w-[18%] rotate-[22deg]",
  "left-[72%] top-[27%] w-[16%] rotate-[-16deg]",
  "left-[68%] top-[56%] w-[16%] rotate-[62deg]",
  "left-[42%] top-[68%] w-[18%] rotate-[10deg]",
  "left-[18%] top-[66%] w-[20%] rotate-[8deg]",
  "left-[10%] top-[80%] w-[18%] rotate-[12deg]",
  "left-[58%] top-[80%] w-[22%] rotate-[9deg]",
  "left-[82%] top-[42%] w-[12%] rotate-[68deg]",
];

const pulses = [
  "left-[14%] top-[18%] h-44 w-44",
  "left-[52%] top-[12%] h-56 w-56",
  "left-[70%] top-[62%] h-52 w-52",
  "left-[18%] top-[64%] h-48 w-48",
];

const dataStreams = [
  { className: "left-[12%] top-[20%] h-px w-[26%] rotate-[18deg]", delay: 0 },
  { className: "left-[36%] top-[30%] h-px w-[18%] rotate-[-14deg]", delay: 0.8 },
  { className: "left-[54%] top-[24%] h-px w-[24%] rotate-[20deg]", delay: 1.6 },
  { className: "left-[22%] top-[70%] h-px w-[30%] rotate-[6deg]", delay: 1.1 },
  { className: "left-[58%] top-[74%] h-px w-[20%] rotate-[12deg]", delay: 2.2 },
  { className: "left-[8%] top-[48%] h-px w-[22%] rotate-[14deg]", delay: 0.5 },
  { className: "left-[48%] top-[54%] h-px w-[26%] rotate-[-10deg]", delay: 1.9 },
  { className: "left-[68%] top-[38%] h-px w-[18%] rotate-[52deg]", delay: 2.7 },
];

const infoPackets = [
  { className: "left-[16%] top-[24%]", drift: [0, 48, 0], delay: 0 },
  { className: "left-[34%] top-[42%]", drift: [0, -36, 0], delay: 0.7 },
  { className: "left-[62%] top-[28%]", drift: [0, 42, 0], delay: 1.4 },
  { className: "left-[74%] top-[62%]", drift: [0, -44, 0], delay: 2.1 },
  { className: "left-[26%] top-[76%]", drift: [0, 38, 0], delay: 2.8 },
];

export default function DataNetworkBackground({ className = "", variant = "dark" }: DataNetworkBackgroundProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  usePauseWhenOffscreen(rootRef);

  const overlayClass =
    variant === "dark"
      ? "bg-[radial-gradient(circle_at_20%_20%,rgba(77,159,255,0.18),transparent_24%),radial-gradient(circle_at_80%_24%,rgba(255,255,255,0.08),transparent_20%),radial-gradient(circle_at_70%_78%,rgba(11,94,215,0.16),transparent_24%)]"
      : "bg-[radial-gradient(circle_at_20%_20%,rgba(77,159,255,0.18),transparent_24%),radial-gradient(circle_at_80%_24%,rgba(255,255,255,0.45),transparent_20%),radial-gradient(circle_at_70%_78%,rgba(11,94,215,0.14),transparent_24%)]";

  const gridClass =
    variant === "dark"
      ? "bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)]"
      : "bg-[linear-gradient(rgba(8,59,138,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(8,59,138,0.06)_1px,transparent_1px)]";

  const lineClass =
    variant === "dark"
      ? "bg-gradient-to-r from-transparent via-cyan-300/70 to-transparent"
      : "bg-gradient-to-r from-transparent via-sky-400/55 to-transparent";

  const nodeClass =
    variant === "dark"
      ? "bg-cyan-300 shadow-[0_0_24px_rgba(103,232,249,0.75)]"
      : "bg-sky-400 shadow-[0_0_22px_rgba(56,189,248,0.42)]";

  const pulseClass =
    variant === "dark"
      ? "bg-[radial-gradient(circle,rgba(103,232,249,0.18),transparent_68%)]"
      : "bg-[radial-gradient(circle,rgba(77,159,255,0.14),transparent_68%)]";

  const streamClass =
    variant === "dark"
      ? "bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.05),rgba(103,232,249,0.95),rgba(255,255,255,0.08),transparent)]"
      : "bg-[linear-gradient(90deg,transparent,rgba(8,59,138,0.04),rgba(56,189,248,0.92),rgba(8,59,138,0.08),transparent)]";

  const packetClass =
    variant === "dark"
      ? "border-white/15 bg-[linear-gradient(135deg,rgba(255,255,255,0.2),rgba(103,232,249,0.3))]"
      : "border-sky-200/50 bg-[linear-gradient(135deg,rgba(255,255,255,0.72),rgba(0,150,255,0.28))]";

  // All loops are CSS keyframes (globals.css) animating transform/opacity only, so they run on the GPU.
  // Pulses, streams and packets are hidden on mobile; lines and nodes stay but stop animating there.
  return (
    <div ref={rootRef} aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <div className={`absolute inset-0 ${overlayClass}`} />
      <div
        className={`ms-desktop-only absolute -inset-[90px] bg-[size:90px_90px] opacity-60 ${gridClass}`}
        style={{ animation: "ms-grid-drift 9s linear infinite" }}
      />

      {pulses.map((pulse, index) => (
        <div
          key={pulse}
          className={`ms-anim absolute hidden rounded-full blur-3xl md:block ${pulseClass} ${pulse}`}
          style={{ animationName: "ms-pulse", animationDuration: `${3 + index * 0.35}s` }}
        />
      ))}

      {lines.map((line, index) => (
        <span
          key={line}
          className={`ms-anim ms-desktop-only absolute h-px origin-left opacity-30 ${lineClass} ${line}`}
          style={{ animationName: "ms-line", animationDuration: `${2.8 + index * 0.2}s` }}
        />
      ))}

      {dataStreams.map((stream) => (
        <span
          key={stream.className}
          className={`ms-anim absolute hidden w-24 blur-[1px] md:block ${streamClass} ${stream.className}`}
          style={{ animationName: "ms-stream", animationDuration: "1.8s", animationDelay: `${stream.delay * 0.5}s`, opacity: 0 }}
        />
      ))}

      {infoPackets.map((packet) => (
        <div
          key={packet.className}
          className={`ms-anim absolute hidden h-7 w-16 items-center gap-1.5 rounded-full border px-2 shadow-[0_0_28px_rgba(0,150,255,0.18)] md:flex ${packetClass} ${packet.className}`}
          style={{ animationName: "ms-packet", animationDuration: "2.2s", animationDelay: `${packet.delay * 0.5}s`, "--drift": `${packet.drift[1]}px` } as CSSProperties}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-sky-300" />
          <span className="h-px flex-1 bg-gradient-to-r from-sky-200/20 via-sky-300/90 to-transparent" />
          <span className="h-2 w-2 rounded-[0.35rem] border border-white/35 bg-sky-200/70" />
        </div>
      ))}

      {nodes.map((node, index) => (
        <span
          key={node.className}
          className={`ms-anim ms-desktop-only absolute rounded-full ${nodeClass} ${node.className}`}
          style={{ animationName: "ms-node", animationDuration: `${1.8 + index * 0.12}s` }}
        />
      ))}
    </div>
  );
}
