const { readFileSync } = require("fs");
const path = require("path");
const matter = require("gray-matter");

/**
 * Renders the *content* (front matter stripped) of a .njk file to HTML.
 * Returns raw HTML for inline preview.
 */
function renderExample(filePath, { nunjucksEnv } = {}) {
  const fullPath = path.isAbsolute(filePath)
    ? filePath
    : path.join(process.cwd(), filePath);

  const raw = readFileSync(fullPath, "utf-8");
  const { content, data } = matter(raw);

  // If you want to allow front matter values in the template body, pass `data` as context:
  // e.g. {{ title }} inside the example snippet.
  const ctx = { ...data };

  try {
    return (nunjucksEnv ? nunjucksEnv.renderString(content, ctx) : "").trim();
  } catch (e) {
    console.log(`Could not render example from ${filePath}`);
    return "";
  }
}

module.exports = { renderExample };
