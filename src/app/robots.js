export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/Dashboard", "/login", "/api/"],
    },
    sitemap: "https://ashraf-portfolio-seven.vercel.app/sitemap.xml",
  };
}
