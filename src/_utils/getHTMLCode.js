const { readFileSync } = require("fs");
const path = require("path");
const matter = require("gray-matter");
const nunjucks = require("nunjucks");
const beautify = require("js-beautify");

/**
 * Takes a path to a template file (with optional front matter) and returns
 * the rendered HTML from its *content* (front matter stripped), prettified.
 *
 * IMPORTANT:
 * - This renders with a Nunjucks environment that points at your includes/layouts,
 *   so `{% include %}` etc. can work.
 */
function getHTMLCode(filePath, { nunjucksEnv } = {}) {
  const fullPath = path.isAbsolute(filePath)
    ? filePath
    : path.join(process.cwd(), filePath);

  const raw = readFileSync(fullPath, "utf-8");
  const { content } = matter(raw);

  let html = "";
  try {
    if (nunjucksEnv) {
      html = nunjucksEnv.renderString(content).trim();
    } else {
      // Fallback: basic render, no custom loader paths
      html = nunjucks.renderString(content).trim();
    }
  } catch (error) {
    console.log(`Could not get HTML code from ${filePath}`);
    // optionally log error if you want:
    // console.log(error);
    html = "";
  }

  const options = beautify.html.defaultOptions();

  return beautify.html(html, {
    indent_size: 2,
    inline: options.inline.filter((tag) => !["label"].includes(tag)),
    max_preserve_newlines: 0,
    wrap_attributes: "preserve",
  });
}

module.exports = { getHTMLCode };
