// Used only for lab builds. Next ships these Geist assets for its overlay.
const path = require("node:path");

const directory = path.dirname(require.resolve("next/package.json"));
const fontPath = (file) => {
  const absolute = path.join(directory, "dist/client/components/react-dev-overlay/font", file);
  return absolute.replace(/\\/g, "/").replace(/^[A-Za-z]:/, "");
};

const css = (family, file) => `/* latin */
@font-face {
  font-family: '${family}';
  font-style: normal;
  font-weight: 100 900;
  font-display: swap;
  src: url(${fontPath(file)}) format('woff2');
}`;

module.exports = {
  "https://fonts.googleapis.com/css2?family=Geist:wght@100..900&display=swap": css("Geist", "geist-latin.woff2"),
  "https://fonts.googleapis.com/css2?family=Geist+Mono:wght@100..900&display=swap": css("Geist Mono", "geist-mono-latin.woff2"),
};
