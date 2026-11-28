# Aidil Azhar — Engineering, AI & Research

A dependency-free static portfolio for GitHub Pages. The public site lives in `docs/` and preserves links to the original WordPress archive. No research results, publications, employer details or private contact details are asserted.

## Preview locally

Run `python3 -m http.server 8000 --directory docs` and open http://localhost:8000. No build step is required.

## Publish

In repository Settings → Pages, select **GitHub Actions** as source for the included workflow, then run **Publish portfolio** from the Actions tab if needed. Alternatively use **Deploy from a branch**, select `main` and `/docs`, and disable the custom publishing workflow to avoid competing deployment attempts. The expected Pages address is https://aidilazharo.github.io/phd/.

## Content

Edit docs/index.html, docs/assets/site.css and docs/assets/site.js. Archived articles are linked, not copied. Verify the original URLs and review any additional research or project disclosures before publication. The existing aidilazhar.com domain is unchanged.

## Content provenance and logo assets

- Original site: https://aidilazhar.com/ — professional headline, categories and selected historical article topics are based on the preceding public-site audit. Article summaries are new editorial descriptions; full posts and media have not been retrieved.
- LinkedIn: https://www.linkedin.com/in/aidilazharo/ — direct access blocked (HTTP 999). Link added; career history, company logos, education, credentials and profile photograph are not imported or inferred.
- Brand logos: local SVGs from Simple Icons (https://github.com/simple-icons/simple-icons); marks remain the property of their respective owners and identify technologies/platforms, not affiliations.
  - C++: https://github.com/simple-icons/simple-icons/blob/develop/icons/cplusplus.svg
  - Google APIs: https://github.com/simple-icons/simple-icons/blob/develop/icons/google.svg
  - AWS: https://github.com/simple-icons/simple-icons/blob/11.15.0/icons/amazonaws.svg
  - Linux: https://github.com/simple-icons/simple-icons/blob/develop/icons/linux.svg
  - ARKit / Apple: https://github.com/simple-icons/simple-icons/blob/develop/icons/apple.svg
  - Drupal: https://github.com/simple-icons/simple-icons/blob/develop/icons/drupal.svg
  - CodeIgniter: https://github.com/simple-icons/simple-icons/blob/develop/icons/codeigniter.svg
  - GitHub: https://github.com/simple-icons/simple-icons/blob/develop/icons/github.svg
  - LinkedIn: https://github.com/simple-icons/simple-icons/blob/11.15.0/icons/linkedin.svg
  - WordPress: https://github.com/simple-icons/simple-icons/blob/develop/icons/wordpress.svg
- A complete migration requires a WordPress WXR export and media archive, plus a LinkedIn PDF/data export and approved original logos. Do not commit private export data to this public repository.

## Content categories

Eight topic sections and a searchable multi-category archive. All ten logo assets and original article links are preserved. Legacy anchors remain compatible. Empty categories are presented as interests rather than fabricated articles.

## Professional portfolio update

The public-facing career timeline, education, professional recognition and skills were summarized from the owner-provided résumé and self-introduction. Eleven roles and four education entries are included. NEC uses the year 2023 only because the CV and appointment letter differ on the start month; the current employment status is not independently verified. The seven organization marks in `docs/assets/logos/profile-organizations.webp` are cropped from the provided documents, with no certificate identifiers, QR codes or contract text. Earlier technology marks are preserved. Salary, home addresses, telephone, personal email, raw source documents, contract terms, internal roadmaps and unverified prospective affiliations are deliberately excluded. The logos identify documented experience and education, not endorsements. Other employers remain text-only until approved artwork is provided.

## Minimal layout

Simplified to a single-column editorial portfolio with compact topic navigation, no decorative hero artwork, plain content sections, responsive layouts and retained dark mode. Career and education content, technology and organization logos, archive filters, and legacy anchors remain intact.

## Design benchmark and transparent logos

The homepage prioritises introduction, experience, education, research and writing, with secondary topics and technical skills in native expandable sections. Design references reviewed: https://brittanychiang.com/, https://leerob.com/, https://www.joshwcomeau.com/, https://www.apple.com/, https://stripe.com/, https://linear.app/ and https://www.nngroup.com/articles/progressive-disclosure/. This is an original layout informed by their information hierarchy, not a copy of their assets or code.

All displayed technology and social SVGs have no background or container padding. The seven institution/employer marks use a transparent indexed PNG sprite derived from the owner-provided artwork (96 × 252 px; white matte removed; fully transparent palette entry). Dark-mode contrast is supported without white logo panels. The favicon is also transparent. The former white-backed WebP sprite is replaced. Native details work without JavaScript; JavaScript opens linked topics on navigation. A standard-library validation script checks anchors, local assets and transparency before publication.
