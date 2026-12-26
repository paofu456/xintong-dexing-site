export const siteConfig = {
  language: "en",
  locale: "en_US",
  siteUrl: undefined as string | undefined,
  siteMode: "local" as "local" | "production",
  contentStatus: "ready" as "demo" | "draft" | "ready",
  navigation: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services/" },
    { label: "Industries", href: "/industries/" },
    { label: "Products", href: "/products/" },
    { label: "How It Works", href: "/how-it-works/" },
    { label: "Project Scenarios", href: "/project-scenarios/" },
    { label: "Insights", href: "/insights/" },
    { label: "About", href: "/about/" },
  ],
};
