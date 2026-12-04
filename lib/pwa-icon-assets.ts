export const fallbackIcons = {
  favicon: "/icons/bolada-verde-favicon.png",
  icon192: "/icons/bolada-verde-192.png",
  icon512: "/icons/bolada-verde-512.png",
};

export const splashLogoUrl = "/pwa/white-label-logo.png";
export const appleTouchIcon = { url: "/apple-touch-icon.png", sizes: "180x180" };

const legacyPlaceholderIcons = {
  favicon: "/icons/white-label-favicon.png",
  icon192: "/icons/white-label-icon-192.png",
  icon512: "/icons/white-label-icon-512.png",
};

export function getPublishedIcon(kind: keyof typeof fallbackIcons, configuredUrl?: string) {
  return configuredUrl && configuredUrl !== legacyPlaceholderIcons[kind] ? configuredUrl : fallbackIcons[kind];
}
