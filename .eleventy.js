module.exports = function (eleventyConfig) {
  eleventyConfig.ignores.add("README.md");

  eleventyConfig.addCollection("posts", (collectionApi) => {
    return collectionApi
      .getFilteredByGlob("posts/*.md")
      .filter((item) => !item.data.eleventyExcludeFromCollections)
      .sort((a, b) => b.date - a.date);
  });

  eleventyConfig.addPassthroughCopy("assets");

  return {
    dir: {
      includes: "_includes",
      output: "_site",
    },
  };
};
