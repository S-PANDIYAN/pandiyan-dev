export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: new URL(
      "/sitemap.xml",
      process.env.SITE_URL || "http://localhost:3000",
    ).href,
  };
}
