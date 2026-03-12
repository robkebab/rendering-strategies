const fs = require("fs");
const path = require("path");
const matter = require("gray-matter");
const { marked } = require("marked");

const POSTS_DIR = path.join(__dirname, "posts");
const DIST_DIR = path.join(__dirname, "dist");
const POSTS_OUT_DIR = path.join(DIST_DIR, "posts");

// Read and parse all markdown posts
const postFiles = fs.readdirSync(POSTS_DIR).filter(f => f.endsWith(".md"));
const posts = postFiles.map(file => {
  const raw = fs.readFileSync(path.join(POSTS_DIR, file), "utf-8");
  const { data, content } = matter(raw);
  const slug = file.replace(/\.md$/, "");
  return {
    slug,
    title: data.title,
    date: data.date instanceof Date
      ? data.date.toISOString().split("T")[0]
      : String(data.date),
    html: marked(content.trim()),
  };
});

// Sort newest first
posts.sort((a, b) => b.date.localeCompare(a.date));

// Ensure output directories exist
fs.mkdirSync(POSTS_OUT_DIR, { recursive: true });

// Copy styles.css
fs.copyFileSync(
  path.join(__dirname, "styles.css"),
  path.join(DIST_DIR, "styles.css")
);

// Generate index.html
const indexHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Simple Blog</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <header>
    <h1>My Blog</h1>
    <p>Thoughts on code and coffee</p>
  </header>

  <main id="posts">
${posts.map(p => `
    <article>
      <h2><a href="posts/${p.slug}.html">${p.title}</a></h2>
      <time datetime="${p.date}">${p.date}</time>
      ${p.html}
    </article>
`).join("")}
  </main>

  <footer>
    <p>&copy; 2026 My Blog</p>
  </footer>
</body>
</html>`;

fs.writeFileSync(path.join(DIST_DIR, "index.html"), indexHtml);

// Generate individual post pages
posts.forEach(p => {
  const postHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${p.title} — Simple Blog</title>
  <link rel="stylesheet" href="../styles.css">
</head>
<body>
  <header>
    <h1><a href="../index.html">My Blog</a></h1>
    <p>Thoughts on code and coffee</p>
  </header>

  <main>
    <article>
      <h2>${p.title}</h2>
      <time datetime="${p.date}">${p.date}</time>
      ${p.html}
    </article>
  </main>

  <footer>
    <p>&copy; 2026 My Blog</p>
  </footer>
</body>
</html>`;

  fs.writeFileSync(path.join(POSTS_OUT_DIR, `${p.slug}.html`), postHtml);
});

console.log(`Built ${posts.length} posts to dist/`);
