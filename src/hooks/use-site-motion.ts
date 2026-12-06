import { useEffect } from "react";

/** Progressive enhancement: content is never hidden while waiting for JavaScript. */
export function useSiteMotion(pathname: string) {
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const targets = document.querySelectorAll<HTMLElement>(
      ".section-heading, .about-grid > div, .why-section > .site-container > h2, .solution-card, .benefit-grid > div, .process-grid, .product-card, .quote-band > .site-container",
    );
    const animations: Animation[] = [];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const element = entry.target as HTMLElement;
          element.classList.add("motion-entered");
          if (!media.matches) {
            const siblings = Array.from(element.parentElement?.children ?? []);
            const stagger = element.matches(".solution-card, .benefit-grid > div, .product-card")
              ? (siblings.indexOf(element) % 3) * 80
              : 0;
            animations.push(
              element.animate(
                [
                  { opacity: 0, translate: "0 20px" },
                  { opacity: 1, translate: "0 0" },
                ],
                {
                  duration: 650,
                  delay: stagger,
                  easing: "cubic-bezier(.2,.7,.2,1)",
                  fill: "backwards",
                },
              ),
            );
          }
          observer.unobserve(element);
        });
      },
      { threshold: 0.12 },
    );
    targets.forEach((target) => observer.observe(target));

    let frame = 0;
    const updateParallax = () => {
      frame = 0;
      document.querySelectorAll<HTMLElement>(".about-image > img").forEach((image) => {
        if (media.matches || window.innerWidth < 1024) {
          image.style.removeProperty("transform");
          return;
        }
        const rect = image.parentElement?.getBoundingClientRect();
        if (!rect || rect.bottom < 0 || rect.top > window.innerHeight) return;
        const offset = Math.max(
          -18,
          Math.min(18, (window.innerHeight / 2 - rect.top - rect.height / 2) * 0.05),
        );
        image.style.transform = `translateY(${offset}px) scale(1.12)`;
      });
    };
    const scroll = () => {
      if (!frame) frame = requestAnimationFrame(updateParallax);
    };
    updateParallax();
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("resize", scroll);
    media.addEventListener("change", scroll);
    return () => {
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("resize", scroll);
      media.removeEventListener("change", scroll);
    };
  }, [pathname]);
}
