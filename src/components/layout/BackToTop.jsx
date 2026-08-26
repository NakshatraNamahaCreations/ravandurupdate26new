"use client";

export default function BackToTop() {
  const toTop = () =>
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });

  const arrow = (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className="size-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 19V6" />
      <path d="m6 11 6-6 6 6" />
    </svg>
  );

  return (
    <button
      type="button"
      onClick={toTop}
      aria-label="Back to top"
      className="group inline-flex items-center gap-3 text-white/70 transition-colors hover:text-accent"
    >
      <span className="relative grid size-11 place-items-center">
        {/* a halo that keeps rippling outward */}
        <span className="motion-safe-only absolute inset-0 animate-[halo_2.6s_ease-out_infinite] rounded-full bg-accent/50" />

        <span className="motion-safe-only relative grid size-11 animate-[bob_3s_ease-in-out_infinite] place-items-center overflow-hidden rounded-full bg-accent-600 text-white shadow-lg shadow-black/30 transition-colors duration-300 group-hover:animate-none group-hover:bg-accent">
          {/* on hover this arrow leaves through the top... */}
          <span className="transition-transform duration-500 ease-out group-hover:-translate-y-9">
            {arrow}
          </span>
          {/* ...and a second one rises to take its place */}
          <span className="absolute translate-y-9 transition-transform duration-500 ease-out group-hover:translate-y-0">
            {arrow}
          </span>
        </span>
      </span>

      <span className="text-[10px] font-bold tracking-[0.28em] uppercase transition-all duration-300 group-hover:tracking-[0.36em]">
        Back To Top
      </span>
    </button>
  );
}
