/** @type {import('next-sitemap').IConfig} */
const config = {
  siteUrl: "https://horlatechs.com",
  generateRobotsTxt: true,
  generateIndexSitemap: true,
  changefreq: "weekly",
  priority: 0.7,
  sitemapSize: 5000,
  // Not pages: keep machine-readable files out of the sitemap.
  exclude: ['/llms.txt'],
  robotsTxtOptions: {
    policies: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
  },
};


export default config;