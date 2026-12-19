"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const links = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Products", href: "/products" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <header className="fixed left-0 top-0 z-50 w-full bg-[linear-gradient(125deg,#0000FF_0%,#06174d_24%,#0018a8_48%,#083b8a_72%,#0000FF_100%)] shadow-[0_12px_36px_rgba(0,0,0,0.12)]">
      <div className="relative mx-auto flex w-full max-w-[1600px] items-center justify-between px-4 py-3 md:px-6 md:py-4">
        <Link
          href="/"
          aria-label="Macro Solution home"
          className="group relative z-10 flex items-center gap-3 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#06174d]"
        >
          <span className="relative grid h-14 w-14 shrink-0 place-items-center md:h-16 md:w-16">
            {/* Soft halo */}
            <span
              aria-hidden="true"
              className="absolute -inset-2 rounded-full bg-[radial-gradient(circle,rgba(125,211,252,0.45),transparent_70%)] opacity-60 blur-md transition duration-500 group-hover:opacity-100"
            />
            {/* Rotating light ring (CSS, GPU-composited) */}
            <span
              aria-hidden="true"
              className="ms-anim absolute -inset-[3px] rounded-full bg-[conic-gradient(from_0deg,#22d3ee,rgba(34,211,238,0)_28%,#4d9fff_52%,rgba(77,159,255,0)_76%,#22d3ee)]"
              style={{ animationName: "ms-spin", animationDuration: "6s", animationTimingFunction: "linear" }}
            />
            {/* Badge */}
            <span className="relative grid h-full w-full place-items-center overflow-hidden rounded-full bg-white shadow-[0_10px_30px_rgba(0,0,0,0.3)] transition duration-300 group-hover:scale-105">
              <Image src="/logo-mark.png" alt="" width={64} height={64} priority className="h-[92%] w-[92%] object-contain" />
              {/* Glass highlight + hover shine */}
              <span aria-hidden="true" className="absolute inset-0 rounded-full bg-[linear-gradient(160deg,rgba(255,255,255,0.55)_0%,transparent_38%)]" />
              <span
                aria-hidden="true"
                className="absolute inset-y-0 -left-1/2 w-1/3 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.85),transparent)] opacity-0 group-hover:animate-[ms-shine_0.9s_ease-out] group-hover:opacity-100"
              />
            </span>
          </span>

          {/* Wordmark: on phones (nav links hidden) and wide screens (room beside the centred links, 1360px+) */}
          <span className="leading-none md:hidden min-[1360px]:block">
            <span className="block text-base font-extrabold uppercase tracking-[0.14em] text-white md:text-lg">
              Macro <span className="text-cyan-300">Solution</span>
            </span>
            <span className="mt-1.5 block text-[10px] font-semibold uppercase tracking-[0.28em] text-white/60">
              Software &amp; IT &middot; Mauritius
            </span>
          </span>
        </Link>

        <nav className="absolute left-1/2 z-10 hidden -translate-x-1/2 items-center gap-1 bg-transparent px-4 py-2.5 md:flex">
          {links.map((item) => {
            const isActive = item.href === "/" ? pathname === "/" : pathname === item.href || pathname.startsWith(`${item.href}/`);
            const isContact = item.href === "/contact";

            return (
              <motion.div key={item.href} whileHover={{ y: -3 }} transition={{ type: "spring", stiffness: 260, damping: 18 }}>
                <Link
                  href={item.href}
                  className={`group relative overflow-hidden px-5 py-3 text-sm font-bold uppercase tracking-[0.2em] transition duration-300 ${
                    isActive
                      ? "bg-white/10 text-white shadow-[0_0_0_1px_rgba(255,255,255,0.18)]"
                      : isContact
                        ? "text-cyan-200 hover:text-white"
                        : "text-white/85 hover:text-white"
                  }`}
                  style={{ clipPath: "polygon(0 0,100% 0,96% 12%,100% 100%,0 100%,6% 50%)" }}
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 translate-x-[-120%] bg-[linear-gradient(105deg,transparent_10%,rgba(255,255,255,0.32)_48%,transparent_86%)] transition duration-700 group-hover:translate-x-[120%]"
                  />
                  <span
                    className="absolute inset-0 border border-white/8 opacity-0 transition duration-300 group-hover:opacity-100"
                    style={{ clipPath: "polygon(0 0,100% 0,96% 12%,100% 100%,0 100%,6% 50%)" }}
                  />
                  {!isActive && (
                    <>
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-4 bottom-1 h-0.5 origin-center scale-x-0 bg-gradient-to-r from-cyan-300 via-hover-blue to-button-blue opacity-0 transition duration-300 ease-out group-hover:scale-x-100 group-hover:opacity-100"
                      />
                      <span className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(77,159,255,0.18),transparent_58%)] opacity-0 transition duration-300 group-hover:opacity-100" />
                    </>
                  )}
                  {isActive && (
                    <>
                      <motion.span
                        layoutId="nav-diamond"
                        className="absolute left-1/2 top-1.5 h-2 w-2 -translate-x-1/2 rotate-45 bg-cyan-300 shadow-[0_0_16px_rgba(125,211,252,0.95)]"
                      />
                      <span className="absolute inset-x-3 bottom-0 h-px bg-[linear-gradient(90deg,transparent,rgba(125,211,252,0.95),transparent)]" />
                    </>
                  )}
                  <span className="relative inline-flex items-center gap-1.5">
                    {item.label}
                    {isContact && <ArrowUpRight size={15} />}
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </nav>

        <button
          onClick={() => setOpen(!open)}
          className="relative z-10 border border-white/18 bg-white/10 p-3 text-white shadow-[0_12px_32px_rgba(0,40,104,0.18)] backdrop-blur-md md:hidden"
          style={{ clipPath: "polygon(0 0,100% 0,94% 100%,0 100%,10% 50%)" }}
          aria-label="Toggle navigation"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mx-4 overflow-hidden border border-white/18 bg-[linear-gradient(180deg,rgba(6,22,58,0.74),rgba(3,18,48,0.82))] shadow-[0_22px_70px_rgba(0,14,38,0.2)] backdrop-blur-xl md:hidden"
            style={{ clipPath: "polygon(0 0,100% 0,100% 100%,10% 100%,0 calc(100% - 30px))" }}
          >
            <div className="flex flex-col gap-3 p-6">
              {links.map((item) => {
                const isActive = item.href === "/" ? pathname === "/" : pathname === item.href || pathname.startsWith(`${item.href}/`);

                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`relative overflow-hidden px-4 py-3 font-bold uppercase tracking-[0.2em] transition ${
                      isActive
                        ? "bg-[linear-gradient(135deg,rgba(77,159,255,0.28),rgba(11,94,215,0.32))] text-white"
                        : "bg-white/6 text-white hover:bg-white/12"
                    }`}
                    style={{ clipPath: "polygon(0 0,100% 0,97% 100%,0 100%,5% 50%)" }}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

