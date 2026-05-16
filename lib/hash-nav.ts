/**
 * Reliable in-page jumps for hash links (sticky nav, SPA-style remounts, same-hash re-clicks).
 */
function getHashTargetId(href: string): string | null {
  if (!href.startsWith("#")) {
    return null;
  }

  const id = decodeURIComponent(href.slice(1)).trim();

  return id.length > 0 ? id : null;
}

export function scrollToHashHref(href: string): boolean {
  if (typeof document === "undefined") {
    return false;
  }

  const id = getHashTargetId(href);
  if (!id) {
    return false;
  }

  const element = document.getElementById(id);
  if (!element) {
    return false;
  }

  element.scrollIntoView({ behavior: "smooth", block: "start" });

  if (typeof window.history.replaceState === "function") {
    const next = `#${encodeURIComponent(id)}`;
    if (window.location.hash !== next) {
      window.history.replaceState(null, "", next);
    }
  }

  return true;
}

export function scheduleScrollToHashHref(
  href: string,
  options?: { afterLayout?: () => void },
): void {
  const afterLayout = options?.afterLayout;

  if (afterLayout) {
    afterLayout();
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        scrollToHashHref(href);
      });
    });
    return;
  }

  scrollToHashHref(href);
}
