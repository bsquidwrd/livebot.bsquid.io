export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/_redirects");
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/img");
}

export const config = {
  dir: {
    input: "src",
    output: "_site",
  },
};
