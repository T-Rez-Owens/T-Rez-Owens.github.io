# Portfolio for truthasap.com

A plain static site (no build step) in `site/`, published to GitHub Pages by
`.github/workflows/pages.yml`. Games are sold and previewed through itch.io.

## Files
- `site/index.html`, `site/styles.css`: the page.
- `site/games.json`: one entry per game. `games.js` turns it into cards.
- `site/play/`: optional free browser previews (for example a Godot web export).
- `site/CNAME`: tells GitHub Pages to serve the site at truthasap.com.
- `.github/workflows/itch-release.yml`: manual upload of a build to itch.io with butler.

## Steps that are yours (nothing here is live yet)
1. Merge this into `T-Rez-Owens/T-Rez-Owens.github.io` (or copy the files in).
2. Repo Settings > Pages > Source: GitHub Actions. The site appears at
   https://t-rez-owens.github.io first.
3. itch.io: create the account and a project page per game, set prices or
   pay-what-you-want, and fill in each game in `site/games.json`.
4. For automatic uploads: create an itch.io API key and save it as the repo
   secret `BUTLER_API_KEY`.
5. DNS at WordPress.com (Domains > truthasap.com > DNS records):
   - A records for the root (blank name): 185.199.108.153, 185.199.109.153,
     185.199.110.153, 185.199.111.153
   - CNAME `www` -> t-rez-owens.github.io
   This moves truthasap.com from the blog to the portfolio. The blog stays free
   at truthasap.wordpress.com. If truthasap.com is the blog's primary address,
   change the primary address back to truthasap.wordpress.com first.
6. Back in Pages settings, enter truthasap.com as the custom domain, then tick
   Enforce HTTPS once it is offered (can take up to 24 hours).
