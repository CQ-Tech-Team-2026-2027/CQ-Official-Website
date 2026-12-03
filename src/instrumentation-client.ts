/**
 * Strips known browser-extension DOM attributes (`bis_skin_checked`, `bis_register`,
 * `__processed_*`) before React hydrates so third-party extensions do not trigger
 * hydration mismatch overlays or terminal errors across routes.
 */
if (typeof window !== 'undefined' && typeof document !== 'undefined') {
  const TARGET_ATTRS = ['bis_skin_checked', 'bis_register'] as const;
  const attempts = new WeakMap<Element, number>();

  const stripElement = (el: Element): boolean => {
    const count = (attempts.get(el) ?? 0) + 1;
    if (count > 2) {
      return false;
    }

    let modified = false;
    for (const attr of TARGET_ATTRS) {
      if (el.hasAttribute(attr)) {
        el.removeAttribute(attr);
        modified = true;
      }
    }

    if (el === document.body) {
      for (const attr of Array.from(el.attributes)) {
        if (attr.name.startsWith('__processed_')) {
          el.removeAttribute(attr.name);
          modified = true;
        }
      }
    }

    if (modified) {
      attempts.set(el, count);
    }
    return true;
  };

  const sweepSubtree = (root: ParentNode) => {
    if (root instanceof Element && !stripElement(root)) {
      return false;
    }
    const nodes = root.querySelectorAll('[bis_skin_checked], [bis_register]');
    for (const node of nodes) {
      if (!stripElement(node)) {
        return false;
      }
    }
    if (root === document && document.body && !stripElement(document.body)) {
      return false;
    }
    return true;
  };

  sweepSubtree(document);

  if (document.readyState === 'loading') {
    window.addEventListener(
      'DOMContentLoaded',
      () => {
        sweepSubtree(document);
      },
      { once: true },
    );
  }

  const root = document.documentElement;
  if (root && typeof MutationObserver !== 'undefined') {
    const observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        if (mutation.type === 'attributes') {
          if (
            mutation.target instanceof Element &&
            !stripElement(mutation.target)
          ) {
            observer.disconnect();
            return;
          }
        } else if (mutation.type === 'childList') {
          for (const added of mutation.addedNodes) {
            if (added instanceof Element && !sweepSubtree(added)) {
              observer.disconnect();
              return;
            }
          }
        }
      }
    });

    observer.observe(root, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: [...TARGET_ATTRS],
    });

    // Stop observing once initial hydration has completed.
    window.setTimeout(() => {
      observer.disconnect();
    }, 2000);
  }
}
