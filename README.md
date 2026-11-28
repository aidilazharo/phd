# Aidil Azhar — Engineering, AI & Research

A dependency-free static portfolio for GitHub Pages. The public site lives in `docs/` and preserves links to the original WordPress archive. No research results, publications, employer details or private contact details are asserted.

## Preview locally

Run `python3 -m http.server 8000 --directory docs` and open http://localhost:8000. No build step is required.

## Publish

In repository Settings → Pages, select **GitHub Actions** as source for the included workflow, then run **Publish portfolio** from the Actions tab if needed. Alternatively use **Deploy from a branch**, select `main` and `/docs`, and disable the custom publishing workflow to avoid competing deployment attempts. The expected Pages address is https://aidilazharo.github.io/phd/.

## Content

Edit docs/index.html, docs/assets/site.css and docs/assets/site.js. Archived articles are linked, not copied. Verify the original URLs and review any additional research or project disclosures before publication. The existing aidilazhar.com domain is unchanged.
