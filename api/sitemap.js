module.exports = (req, res) => {
  const host = req.headers["x-forwarded-host"] || req.headers.host || "localhost:8000";
  const proto = (req.headers["x-forwarded-proto"] || "https").split(",")[0].trim();
  const origin = `${proto}://${host}`;
  const today = new Date().toISOString().split("T")[0];

  const images = [
    {
      loc: `${origin}/Smooth_animation_between_two_images_ecf1948e-jpg-frames/ezgif-frame-001.jpg`,
      title: "Sadali Sanjana — Union Assurance Life Insurance Advisor"
    },
    {
      loc: `${origin}/assets/plan-flexlife.jpg`,
      title: "Union Assurance FlexLife Plan — Sadali Sanjana"
    },
    {
      loc: `${origin}/assets/plan-life-plus.jpg`,
      title: "Union Life Plus Plan — Sadali Sanjana"
    },
    {
      loc: `${origin}/assets/plan-premier-life.jpg`,
      title: "Union Assurance Premier Life Plan — Sadali Sanjana"
    },
    {
      loc: `${origin}/assets/plan-sisumaga.jpg`,
      title: "Union Sisumaga Plus Child Education Plan — Sadali Sanjana"
    },
    {
      loc: `${origin}/assets/plan-health360.jpg`,
      title: "Union Health 360 and Smart Health — Sadali Sanjana"
    },
    {
      loc: `${origin}/assets/plan-retirement.jpg`,
      title: "Single Premium Advantage and Retirement — Union Assurance"
    }
  ];

  const imageXml = images
    .map(
      (img) => `    <image:image>
      <image:loc>${img.loc}</image:loc>
      <image:title>${img.title}</image:title>
    </image:image>`
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${origin}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
${imageXml}
  </url>
</urlset>`;

  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400");
  res.status(200).send(xml);
};
