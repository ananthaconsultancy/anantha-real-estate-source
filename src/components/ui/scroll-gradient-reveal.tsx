import { useEffect, useRef } from "react";

/** Scroll-reveal backdrop adapted from Cycloto's supplied rising-hill design. */
export default function ScrollGradientReveal({ page = false }: { page?: boolean }) {
  const backdropRef = useRef<HTMLDivElement>(null);
  const hillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const backdrop = backdropRef.current;
    const hill = hillRef.current;
    if (!backdrop || !hill) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const render = () => {
      frame = 0;
      const top = backdrop.getBoundingClientRect().top;
      const viewport = window.innerHeight;
      const position = page ? 0.45 + window.scrollY / (viewport * 1.1) : (viewport * 0.88 - top) / (viewport * 1.16);
      const progress = Math.max(0, Math.min(1, position));
      const rise = progress * progress * (3 - 2 * progress);
      hill.style.setProperty("--hill-offset", `${100 - rise * 124}%`);
    };

    const queueRender = () => {
      if (!reducedMotion.matches && !frame) frame = window.requestAnimationFrame(render);
    };

    const syncPreference = () => {
      if (reducedMotion.matches) {
        window.cancelAnimationFrame(frame);
        frame = 0;
        hill.style.setProperty("--hill-offset", "-24%");
      } else {
        queueRender();
      }
    };

    window.addEventListener("scroll", queueRender, { passive: true });
    window.addEventListener("resize", queueRender);
    reducedMotion.addEventListener("change", syncPreference);
    syncPreference();

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queueRender);
      window.removeEventListener("resize", queueRender);
      reducedMotion.removeEventListener("change", syncPreference);
    };
  }, [page]);

  return (
    <div
      ref={backdropRef}
      aria-hidden="true"
      className={`pointer-events-none inset-0 -z-10 overflow-hidden ${page ? "fixed" : "absolute"}`}
    >
      <div
        ref={hillRef}
        className="absolute left-1/2 top-0 h-[145%] w-[158%] rounded-t-[50%_28%] blur-[clamp(12px,2vw,30px)]"
        style={{
          transform: "translate3d(-50%, var(--hill-offset, 100%), 0)",
          background: "linear-gradient(180deg, #01aeff52, #0082dc40 16%, #40489525 47%, #7a6cce30 100%)",
        }}
      />
    </div>
  );
}
