const NAMESPACE = "alchemist501-github-io";
const BASE_URL = "https://countapi.mileshilliard.com/api/v1";

export const HOME_VIEW_KEY = "site-home";

export const getBlogViewKey = (slug: string): string =>
  `blog-${slug.replace(/[^a-zA-Z0-9_-]/g, "-")}`;

const isLocalhost = (): boolean => {
  if (typeof window === "undefined") return true;
  const host = window.location.hostname;
  return host === "localhost" || host === "127.0.0.1" || host === "";
};

export const trackPageView = async (key: string): Promise<void> => {
  if (typeof window === "undefined" || isLocalhost()) return;

  const sessionKey = `viewed:${key}`;
  if (sessionStorage.getItem(sessionKey)) return;

  try {
    const res = await fetch(`${BASE_URL}/hit/${NAMESPACE}-${key}`);
    if (res.ok) {
      sessionStorage.setItem(sessionKey, "1");
    }
  } catch {
    // Ignore network/ad-blocker failures silently
  }
};

export const getPageViews = async (key: string): Promise<number> => {
  try {
    const res = await fetch(`${BASE_URL}/get/${NAMESPACE}-${key}`);
    if (res.status === 404) return 0;
    if (!res.ok) return 0;
    const data = await res.json();
    return Number(data?.value) || 0;
  } catch {
    return 0;
  }
};
