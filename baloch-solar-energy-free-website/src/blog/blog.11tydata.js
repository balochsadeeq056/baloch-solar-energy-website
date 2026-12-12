// Directory data for all blog posts.
// Draft posts are not built and are excluded from collections,
// so they never appear on the website, sitemap or RSS feed.
module.exports = {
  layout: "layouts/post.njk",
  tags: ["post"],
  isPost: true,
  author: "Baloch Solar Energy",
  eleventyComputed: {
    permalink: (data) =>
      data.draft ? false : `/blog/${data.page.fileSlug}/`,
    eleventyExcludeFromCollections: (data) => Boolean(data.draft),
  },
};
