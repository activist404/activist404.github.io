# Yan Savitskii - Personal Blog

Personal tech blog of **Yan Savitskii**, Software Engineer at wundersoft.

GitHub: [@activist404](https://github.com/activist404)  
Telegram: [@activist404](https://t.me/activist404)  
Email: [savitskiy.log@gmail.com](mailto:savitskiy.log@gmail.com)

Built with Jekyll and hosted on GitHub Pages.

## Writing a new article

1. Create a Markdown file in `_posts/` named `YYYY-MM-DD-slug.md`, for example `_posts/2026-01-15-my-new-article.md`.
2. Add front matter at the top:

```yaml
---
title: "My new article"
date: 2026-01-15 12:00:00 +0300
categories: [engineering]
tags: [python, backend]
---
```

`layout: post` and `author` are applied automatically from `_config.yml`.

3. Write the article in Markdown below the front matter.
4. Commit and push to `main` - GitHub Pages rebuilds the site automatically.

The URL will be `/<slug>/`, and the article appears on the home page automatically with its date, tags and excerpt.

### Images and code

- Put images in `images/` and reference them like `![Alt]({{ site.baseurl }}/images/picture.png)`.
- Fenced code blocks are syntax-highlighted automatically.
- A "copy" button is added to code blocks automatically.
- The home page has a client-side search over titles, tags and excerpts.

## Local preview

```bash
gem install github-pages
jekyll serve
```

Then open <http://127.0.0.1:4000/>.

## Customization

Site identity, bio, avatar and social links live in `_config.yml`. The design lives in `style.scss` and `_sass/`, templates in `_layouts/` and `_includes/`.
