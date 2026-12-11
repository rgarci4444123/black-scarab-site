export type SiteNavLink = {
  label: string;
  href: string;
  isPage?: boolean;
  matchPaths?: string[];
};

export const primaryNavLinks: SiteNavLink[] = [
  { label: "News", href: "/news", isPage: true },
  { label: "Insights", href: "/insights", isPage: true },
  { label: "Markets", href: "/markets", isPage: true },
  { label: "Events", href: "/events", isPage: true },
  { label: "Talent", href: "/talent", isPage: true, matchPaths: ["/career-paths"] },
];
