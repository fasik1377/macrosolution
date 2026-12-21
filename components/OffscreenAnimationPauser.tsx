"use client";

/**
 * Site-wide performance helper.
 *
 * The site has hundreds of decorative, never-ending animations (framer-motion loops and CSS
 * keyframes). Even when GPU-composited, every running animation costs the browser work each
 * frame. This module pauses infinite animations whose element is off-screen and resumes them
 * when it scrolls back into view. One-shot animations (entrances, hovers) are never touched.
 *
 * It deliberately avoids document.getAnimations()/element.getAnimations(): with this many
 * animations those calls are very expensive. Instead, loops are registered as they are created:
 *  - framer-motion's GPU loops go through Element.prototype.animate, which is wrapped here;
 *  - CSS keyframe loops announce themselves with the `animationstart` event.
 * Registration runs at module load, before React hydrates, so no animation is missed.
 *
 * Visibility is tracked per page section (the nearest <section>/<header>/<footer>), not per
 * animated element, so only a handful of elements are observed.
 */

type Group = { loops: Set<Animation>; cssTargets: Set<HTMLElement>; visible: boolean };

const groups = new WeakMap<Element, Group>();
let observer: IntersectionObserver | null = null;

function applyVisibility(group: Group) {
  for (const animation of group.loops) {
    if (animation.playState === "idle" || animation.playState === "finished") {
      group.loops.delete(animation); // cancelled or replaced by framer
      continue;
    }
    if (group.visible && animation.playState === "paused") animation.play();
    else if (!group.visible && animation.playState === "running") animation.pause();
  }
  for (const target of group.cssTargets) {
    if (!target.isConnected) {
      group.cssTargets.delete(target);
      continue;
    }
    // Inline play-state keeps stylesheet rules (e.g. pause-on-hover) working once visible again.
    target.style.animationPlayState = group.visible ? "" : "paused";
  }
}

// Fixed overlays (holiday popup, snow, Santa) are always on screen: never pause them, otherwise
// IntersectionObserver on their moving/clipped children toggles them on and off (visible flicker).
const ALWAYS_RUN = "[data-ms-always-run]";

function getGroup(target: Element): Group {
  const container = target.closest("section, header, footer") ?? target;
  let group = groups.get(container);
  if (!group) {
    group = { loops: new Set(), cssTargets: new Set(), visible: true };
    groups.set(container, group);
    observer?.observe(container);
  }
  return group;
}

if (typeof window !== "undefined" && typeof IntersectionObserver !== "undefined" && !("__msPauser" in window)) {
  (window as unknown as Record<string, boolean>).__msPauser = true;

  observer = new IntersectionObserver(
    (records) => {
      for (const record of records) {
        const group = groups.get(record.target);
        if (!group) continue;
        group.visible = record.isIntersecting;
        applyVisibility(group);
      }
    },
    { rootMargin: "150px" },
  );

  const originalAnimate = Element.prototype.animate;
  Element.prototype.animate = function patchedAnimate(this: Element, ...args: Parameters<Element["animate"]>) {
    const animation = originalAnimate.apply(this, args);
    const options = args[1];
    if (typeof options === "object" && options?.iterations === Infinity && !this.closest(ALWAYS_RUN)) {
      const group = getGroup(this);
      group.loops.add(animation);
      if (!group.visible) animation.pause();
    }
    return animation;
  };

  document.addEventListener(
    "animationstart",
    (event) => {
      const target = event.target;
      if (!(target instanceof Element) || target.closest(ALWAYS_RUN)) return;
      if (getComputedStyle(target).animationIterationCount.split(",").every((count) => count.trim() !== "infinite")) return;
      if (!(target instanceof HTMLElement)) return;
      const group = getGroup(target);
      group.cssTargets.add(target);
      if (!group.visible) target.style.animationPlayState = "paused";
    },
    true,
  );
}

export default function OffscreenAnimationPauser() {
  return null;
}
