# cloudsave.neocities.org

cloudsave official fan site

_Want something more delicious, but cant quite get it? Check with the chef!_

## For the Sous
### Create a post from the template

1. **Copy the template.**
   - **a.** In your browser editor, open `posts/post-template.md`.
   - **b.** Copy it to a new file in `posts/`, for example `posts/my-first-post.md`.

2. **Fill in the front matter** at the top of your new file. It starts and ends with `---`. For example:

   ```yaml
   ---
   title: My first post
   description: A short summary shown on the homepage.
   date: 2026-12-12
   permalink: /posts/my-first-post/
   eleventyExcludeFromCollections: false
   layout: layouts/post.njk
   ---
   ```

   - **a.** Replace `title` and `description` with your post's title and a short summary.
   - **b.** Set `date` using `YYYY-MM-DD`.
   - **c.** Give `permalink` a unique URL, such as `/posts/my-first-post/`.
   - **d.** Set `eleventyExcludeFromCollections` to `false` in the copy so it appears on the homepage. Keep it `true` in the original template.
   - **e.** Leave `layout` as `layouts/post.njk`; changing it can stop the post from displaying correctly.

3. **Write the post.**
   - **a.** Add your text below the closing `---`.
   - **b.** Use Markdown headings, emphasis, links, and lists as shown in the template.

4. The homepage lists posts newest first. Leave the original template's exclusion and layout settings unchanged.

## Add an image to a post

1. Upload the image into `assets/images/` using your browser's file upload or add-file feature. Keep the filename simple and note its exact spelling and extension.
2. In the post body, where you want the image to appear, add a Markdown image link:

   ```markdown
   ![Grandma's house](/assets/images/grandma-house.png)
   ```

   Replace the description and filename with your own. The description in square brackets is alt text for readers using assistive technology. Files in `assets/` are copied to the built site automatically.

Edit `index.njk` for the homepage, `_includes/layouts/post.njk` for each post’s HTML, and `assets/styles.css` for the styles.

---

## For the Chef
### Getting the Ingredients & Cooking

```sh
npm install
npm start
```

Open the local URL printed by Eleventy (usually http://localhost:8080). Eleventy watches your files and refreshes the browser as you edit.

To generate the static site without starting the development server:

```sh
npm run build
```
