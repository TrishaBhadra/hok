import { useEffect, useRef } from "react";

// Adds 'in' class to children with .reveal once they enter the viewport.
// Used for slow, cinematic, IntersectionObserver-based reveal animations
// without forcing every section to import framer-motion.
export default function useReveal() {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const items = root.querySelectorAll(".reveal");
    if (!items.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18, rootMargin: "0px 0px -10% 0px" }
    );

    items.forEach((el) => io.observe(el));

    return () => io.disconnect();
  }, []);

  return rootRef;
}
