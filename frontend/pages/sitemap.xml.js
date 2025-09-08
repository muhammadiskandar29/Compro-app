const Sitemap = () => {
    // Sitemap tidak perlu dirender di browser
    return null;
  };
  
  // Generate sitemap secara server-side
  export const getServerSideProps = async ({ res }) => {
    // Daftar URL untuk sitemap
    const staticPages = [
      {
        url: "https://hugearns.com/",
        priority: 0.8,
        changefreq: "weekly",
      },
      {
        url: "https://hugearns.com/about-us",
        priority: 0.8,
        changefreq: "weekly",
      },
      {
        url: "https://hugearns.com/servis",
        priority: 0.8,
        changefreq: "weekly",
      },
      {
        url: "https://hugearns.com/work",
        priority: 0.8,
        changefreq: "weekly",
      },
      {
        url: "https://hugearns.com/store",
        priority: 0.8,
        changefreq: "weekly",
      },
      {
        url: "https://hugearns.com/contact-us",
        priority: 0.8,
        changefreq: "weekly",
      },
      {
        url: "https://hugearns.com/favicon.ico",
        priority: 0.1,
        changefreq: "weekly",
      },
    ];
  
    // Format XML untuk sitemap
    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
    <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
      ${staticPages
        .map(
          (page) => `
        <url>
          <loc>${page.url}</loc>
          <priority>${page.priority}</priority>
          <changefreq>${page.changefreq}</changefreq>
        </url>
      `
        )
        .join("")}
    </urlset>`;
  
    // Header untuk XML
    res.setHeader("Content-Type", "application/xml");
    res.write(sitemap);
    res.end();
  
    // Return empty props karena halaman ini tidak dirender
    return {
      props: {},
    };
  };
  
  export default Sitemap;
  