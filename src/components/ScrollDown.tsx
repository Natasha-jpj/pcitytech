"use client";

export default function ScrollDown() {
  function fadeHero(off: boolean) {
    const bg = document.getElementById("hero-bg");
    if (!bg) return;
    if (off) {
      bg.classList.add("opacity-0", "pointer-events-none");
    } else {
      bg.classList.remove("opacity-0", "pointer-events-none");
    }
  }

  function handleClick(e: React.MouseEvent) {
    e.preventDefault();
    fadeHero(true);

    // Faster smooth scroll to introduction section
    const introSection = document.getElementById("introduction");
    if (introSection) {
      const targetPosition = introSection.offsetTop;
      const startPosition = window.pageYOffset;
      const distance = targetPosition - startPosition;
      const duration = 1200; // Much faster - 1.2 seconds
      let start: number | null = null;

      function animation(currentTime: number) {
        if (start === null) start = currentTime;
        const timeElapsed = currentTime - start;
        const run = easeOutQuad(timeElapsed, startPosition, distance, duration);
        window.scrollTo(0, run);
        if (timeElapsed < duration) requestAnimationFrame(animation);
      }

      // Faster easing function
      function easeOutQuad(t: number, b: number, c: number, d: number): number {
        t /= d;
        return -c * t * (t - 2) + b;
      }

      requestAnimationFrame(animation);
    }
  }

  // keep hero hidden while scrolled down; show again near top
  if (typeof window !== "undefined") {
    if (!(window as any)._heroScrollBound) {
      (window as any)._heroScrollBound = true;
      window.addEventListener(
        "scroll",
        () => {
          const off = window.scrollY > window.innerHeight * 0.6;
          fadeHero(off);
        },
        { passive: true }
      );
    }
  }

  return (
    <button
      onClick={handleClick}
      aria-label="Scroll to introduction"
      className="mt-16 inline-flex h-12 w-12 items-center justify-center rounded-full ring-1 ring-white/30 hover:ring-white transition"
      style={{ animation: "float-y-slow 3s ease-in-out infinite" }}
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
           stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="6 9 12 15 18 9"></polyline>
      </svg>
    </button>
  );
}