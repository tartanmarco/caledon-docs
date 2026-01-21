const syntaxHighlight = require("@11ty/eleventy-plugin-syntaxhighlight");
const path = require("path");
const nunjucks = require("nunjucks");

const { getFrontmatter } = require("./src/_utils/getFrontMatter");
const { getHTMLCode } = require("./src/_utils/getHTMLCode");
const { renderExample } = require("./src/_utils/renderExample");

module.exports = function (eleventyConfig) {
  eleventyConfig.addPlugin(syntaxHighlight);
  eleventyConfig.addPassthroughCopy({ "src/css": "css" });
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addPassthroughCopy({ "src/images": "images" });


  // Create a Nunjucks env for helper rendering (so includes/macros can resolve).
  // Note: Eleventy resolves templates relative to your input/includes; we mirror that here.
  const nunjucksEnv = nunjucks.configure(
    [
      path.join(process.cwd(), "src"), // content root
      path.join(process.cwd(), "src/_includes"), // includes/macros
    ],
    { noCache: true }
  );

  // Front matter helper (already working in your config)
  eleventyConfig.addNunjucksGlobal("getFrontmatter", function (filePath) {
    const fullPath = path.isAbsolute(filePath)
      ? filePath
      : path.join(process.cwd(), filePath);

    return getFrontmatter(fullPath);
  });

  // Render + prettify HTML from a template file's content (front matter stripped)
  eleventyConfig.addNunjucksGlobal("getHTMLCode", function (filePath) {
    const fullPath = path.isAbsolute(filePath)
      ? filePath
      : path.join(process.cwd(), filePath);

    return getHTMLCode(fullPath, { nunjucksEnv });
  });

  // Render the template HTML file wherever referenced
  eleventyConfig.addNunjucksGlobal("renderExample", function (filePath) {
    const fullPath = path.isAbsolute(filePath)
      ? filePath
      : path.join(process.cwd(), filePath);

    return renderExample(fullPath, { nunjucksEnv });
  });

  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
      layouts: "_includes/layouts",
    },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    pathPrefix: "/caledon/",
  };
};
