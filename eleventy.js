module.exports = function (eleventyConfig) {
  // Copy static assets and the Decap CMS admin folder as-is.
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addPassthroughCopy({ "src/admin": "admin" });

  // Published blog posts, newest first. Drafts are excluded everywhere.
  eleventyConfig.addCollection("posts", function (collectionApi) {
    return collectionApi
      .getFilteredByTag("post")
      .filter((item) => !item.data.draft)
      .sort((a, b) => b.date - a.date);
  });

  // Human-readable date, e.g. 12 December 2026.
  eleventyConfig.addFilter("readableDate", function (value) {
    const date = value instanceof Date ? value : new Date(value);
    return date.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    });
  });

  // ISO date for schema, sitemap and RSS.
  eleventyConfig.addFilter("isoDate", function (value) {
    const date = value instanceof Date ? value : new Date(value);
    return date.toISOString();
  });

  eleventyConfig.addFilter("dateOnly", function (value) {
    const date = value instanceof Date ? value : new Date(value);
    return date.toISOString().slice(0, 10);
  });

  // Absolute URL from the single site-url setting (src/_data/site.json).
  eleventyConfig.addFilter("absoluteUrl", function (path, siteUrl) {
    const base = String(siteUrl || "").replace(/\/+$/, "");
    const clean = String(path || "/").startsWith("/") ? path : "/" + path;
    return base + clean;
  });

  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
      data: "_data",
    },
    templateFormats: ["njk", "md", "html"],
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
};
