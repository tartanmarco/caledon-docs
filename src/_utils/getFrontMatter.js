const { readFileSync } = require("fs");
const matter = require("gray-matter");

/**
 * Takes a path to a template file and returns front matter data as an object.
 * @param {string} filePath
 * @returns {{ [key: string]: unknown }}
 */
function getFrontmatter(filePath) {
  return matter(readFileSync(filePath, "utf-8")).data;
}

module.exports = { getFrontmatter };