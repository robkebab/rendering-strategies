const express = require("express");
const app = express();
const PORT = 3000;

const posts = [
  {
    title: "Why I Switched to Plain HTML",
    date: "2026-03-12",
    body: "Sometimes the best framework is no framework. A single HTML file, a stylesheet, and a few lines of JavaScript can get you surprisingly far.",
  },
  {
    title: "Morning Coffee Routine",
    date: "2026-03-10",
    body: "Two scoops, coarse grind, French press, four minutes. That's it. No pour-over theatrics, no scales. Just coffee.",
  },
  {
    title: "Hello World",
    date: "2026-03-08",
    body: "First post. Nothing fancy here — just a simple blog to collect some thoughts. More to come.",
  },
];

app.use(express.static(__dirname));

app.get("/", (req, res) => {
  const postsHtml = posts
    .map(
      (post) => `
    <article>
      <h2>${post.title}</h2>
      <time datetime="${post.date}">${post.date}</time>
      <p>${post.body}</p>
    </article>`
    )
    .join("\n");

  res.send(`<!DOCTYPE html>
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
${postsHtml}
  </main>

  <footer>
    <p>&copy; 2026 My Blog</p>
  </footer>
</body>
</html>`);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
