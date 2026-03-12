# Rendering Strategies

A hands-on comparison of web rendering strategies. Each Git branch implements the same simple blog using a different approach, so you can see exactly how the code and output differ.

## Branches

| Branch | Strategy | Tech | Description |
|--------|----------|------|-------------|
| [`main`](../../tree/main) | Pure HTML | Vanilla HTML/CSS/JS | All content is hand-written directly in static HTML. No build step, no framework. |
| [`csr`](../../tree/csr) | Client-Side Rendering | React, Vite | The server sends an empty `<div id="root">`. React builds the entire page in the browser via JavaScript. |
| [`ssr`](../../tree/ssr) | Server-Side Rendering | Express, Node.js | The server generates the full HTML on every request using template literals. No client-side JS required. |
| [`ssg`](../../tree/ssg) | Static Site Generation | Node.js, Marked, gray-matter | Posts are authored in Markdown. A build script pre-renders all pages to static HTML at build time. |
| [`mix`](../../tree/mix) | Mixed / Hybrid | *(placeholder)* | Reserved for a hybrid approach (e.g. static HTML enhanced with client-side JS). Currently matches `main`. |

## Switching Between Branches

### On GitHub

Use the branch dropdown near the top-left of the repo page, or click the branch links in the table above to jump directly to each branch's code.

### Locally

```bash
# Clone the repo
git clone https://github.com/robkebab/rendering-strategies.git
cd rendering-strategies

# List all branches
git branch -a

# Switch to a branch
git checkout csr   # or ssr, ssg, mix
```

## Running Each Branch

- **main / mix** -- Open `index.html` in a browser, or run `node server.js` and visit `http://localhost:3000`.
- **csr** -- `npm install && npm run dev`, then visit the URL Vite prints.
- **ssr** -- `npm install && node server.js`, then visit `http://localhost:3000`.
- **ssg** -- `npm install && node build.js`, then open `dist/index.html` in a browser.
