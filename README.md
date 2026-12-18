# himanzero.github.io

Personal essays and open-source project showcase for Himan Zero, deployed directly on GitHub Pages via native Jekyll (zero npm dependencies, zero trackers, RSS at `/feed.xml`).

## Publishing a New Essay

1. Create `_posts/YYYY-MM-DD-your-slug.md` with YAML frontmatter:
   ```markdown
   ---
   layout: post
   title: "Your Essay Title"
   date: YYYY-MM-DD HH:MM:SS -0500
   ---
   ```
2. Commit and push to `main`:
   ```zsh
   git add _posts/YYYY-MM-DD-your-slug.md
   git commit -m "post: add <short title>"
   git push github main
   ```
3. GitHub Pages automatically builds and publishes to `https://himanzero.github.io` and updates `/feed.xml`.
