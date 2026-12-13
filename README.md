# cloudsave.neocities.org

cloudsave official fan site

## Cloudsave

A minimal Eleventy blog starter for the cloudsave fan site with one homepage, one post layout, and one example post.

## Get started

```sh
npm install
npm start
```

Open the local URL printed by Eleventy (usually http://localhost:8080). Eleventy watches your files and refreshes the browser as you edit.

To generate the static site without starting the development server:

```sh
npm run build
```

## Add a post

Create a Markdown file in `posts/` with `title`, `description`, `date`, `layout`, and a unique `permalink` in its front matter. The homepage automatically lists all Markdown posts in that folder, newest first.

Edit `index.njk` for the homepage, `_includes/layouts/post.njk` for each post’s HTML, and `assets/styles.css` for the styles.
