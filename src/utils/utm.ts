export function buildCheckoutUrl(baseCheckoutUrl: string): string {
  const trimmed = baseCheckoutUrl.trim();
  if (!trimmed) {
    return "";
  }

  if (typeof window === "undefined") {
    return trimmed;
  }

  try {
    const targetUrl = new URL(trimmed, window.location.origin);
    const currentParams = new URLSearchParams(window.location.search);

    currentParams.forEach((value, key) => {
      if (!targetUrl.searchParams.has(key)) {
        targetUrl.searchParams.set(key, value);
      }
    });

    return targetUrl.toString();
  } catch {
    return trimmed;
  }
}

export function redirectToCheckout(baseCheckoutUrl: string): void {
  const finalUrl = buildCheckoutUrl(baseCheckoutUrl);
  if (!finalUrl || typeof window === "undefined") return;
  window.location.assign(finalUrl);
}

export function syncCheckoutUrlsWithSearchParams(): void {
  if (typeof window === "undefined" || !window.location.search) {
    return;
  }

  const anchors = document.querySelectorAll<HTMLAnchorElement>(
    'a[data-checkout-link="true"][href], a[href*="checkout"]'
  );
  anchors.forEach((anchor) => {
    const rawHref = anchor.getAttribute("href");
    if (!rawHref || rawHref.startsWith("#")) return;
    const updated = buildCheckoutUrl(rawHref);
    if (updated && updated !== rawHref) {
      anchor.setAttribute("href", updated);
    }
  });

  const forms = document.querySelectorAll<HTMLFormElement>(
    'form[data-checkout-form="true"][action], form[action*="checkout"]'
  );
  forms.forEach((form) => {
    const rawAction = form.getAttribute("action");
    if (!rawAction) return;
    const updated = buildCheckoutUrl(rawAction);
    if (updated && updated !== rawAction) {
      form.setAttribute("action", updated);
    }
  });

  const iframes = document.querySelectorAll<HTMLIFrameElement>(
    'iframe[data-checkout-iframe="true"][src], iframe[src*="checkout"]'
  );
  iframes.forEach((iframe) => {
    const rawSrc = iframe.getAttribute("src");
    if (!rawSrc) return;
    const updated = buildCheckoutUrl(rawSrc);
    if (updated && updated !== rawSrc) {
      iframe.setAttribute("src", updated);
    }
  });
}

export function scrollToPlans(): void {
  const el = document.getElementById("planos");
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}
