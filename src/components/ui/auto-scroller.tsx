import { useEffect, useRef, useState, type ReactNode } from "react";
import { Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";

type AutoScrollerProps = {
  children: ReactNode;
  /** Scroll speed in CSS px per second. */
  speed?: number;
  /** Accessible name for the strip, e.g. "Recent work". */
  label: string;
  className?: string;
};

/** How long auto-scroll waits after the user swipes, drags or scrolls. */
const RESUME_DELAY = 2000;

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

/**
 * A horizontal strip that scrolls itself in an endless loop and can also be
 * swiped, dragged or scrolled by hand. Auto-scroll pauses while the user
 * interacts, when the strip is off-screen, when the pause button is pressed,
 * and entirely when the device asks for reduced motion (the strip then snaps
 * photo by photo instead).
 */
export function AutoScroller({ children, speed = 30, label, className }: AutoScrollerProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const secondCopyRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [paused, setPaused] = useState(false);
  const animate = !reducedMotion;

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el || !animate || paused) return;

    let pos = el.scrollLeft; // our own float position: browsers round scrollLeft
    let last = performance.now();
    let frame = 0;
    let visible = true;
    let resumeAt = 0;

    const loopWidth = () => secondCopyRef.current?.offsetLeft ?? 0;

    const tick = (now: number) => {
      const dt = Math.min(now - last, 100) / 1000;
      last = now;
      if (visible && !document.hidden && now >= resumeAt) {
        const width = loopWidth();
        if (Math.abs(el.scrollLeft - pos) > 2) pos = el.scrollLeft; // user moved it
        pos += speed * dt;
        if (width > 0 && pos >= width) pos -= width;
        el.scrollLeft = pos;
      }
      frame = requestAnimationFrame(tick);
    };

    const hold = () => {
      resumeAt = performance.now() + RESUME_DELAY;
    };
    const events = ["pointerdown", "touchstart", "wheel", "keydown"] as const;
    events.forEach((e) => el.addEventListener(e, hold, { passive: true }));

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    observer.observe(el);

    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      events.forEach((e) => el.removeEventListener(e, hold));
    };
  }, [animate, paused, speed]);

  const items = "flex shrink-0 gap-1.5 pr-1.5";

  return (
    <div className={cn("relative", className)}>
      <div
        ref={scrollerRef}
        role="region"
        aria-label={label}
        tabIndex={0}
        className={cn(
          "no-scrollbar fade-x flex overflow-x-auto overscroll-x-contain focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose",
          !animate && "snap-x snap-mandatory",
        )}
      >
        <div className={items}>{children}</div>
        {/* Second copy makes the loop seamless; hidden from screen readers. */}
        {animate && (
          <div ref={secondCopyRef} className={items} aria-hidden>
            {children}
          </div>
        )}
      </div>

      {animate && (
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          aria-label={paused ? "Play photo strip" : "Pause photo strip"}
          className="absolute right-3 bottom-3 grid size-9 place-items-center rounded-full bg-white/85 text-ink shadow-sm backdrop-blur transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose"
        >
          {paused ? <Play className="size-4" aria-hidden /> : <Pause className="size-4" aria-hidden />}
        </button>
      )}
    </div>
  );
}
