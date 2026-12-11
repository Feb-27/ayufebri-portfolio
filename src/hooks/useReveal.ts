import { useEffect } from "react";

/**
 * Adds `.is-visible` to any element with `.reveal` once it enters the viewport.
 * Mount once at the app root.
 */
export function useReveal() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll<HTMLElement>(".reveal").forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    const observeRevealElements = (root: ParentNode) => {
      if (root instanceof HTMLElement && root.matches(".reveal:not([data-reveal-observed])")) {
        root.dataset.revealObserved = "true";
        io.observe(root);
      }
      root.querySelectorAll<HTMLElement>(".reveal:not([data-reveal-observed])").forEach((el) => {
        el.dataset.revealObserved = "true";
        io.observe(el);
      });
    };
    observeRevealElements(document);
    const mutations = new MutationObserver((records) => {
      records.forEach((record) => record.addedNodes.forEach((node) => {
        if (node instanceof HTMLElement) observeRevealElements(node);
      }));
    });
    mutations.observe(document.body, { childList: true, subtree: true });
    return () => { mutations.disconnect(); io.disconnect(); };
  }, []);
}
