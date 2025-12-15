# BootstrapResponsiveDrupal

BootstrapResponsiveDrupal is a mobile-first Drupal 10 sub-theme based on Classy and Bootstrap 5. It provides responsive templates, accessibility-minded markup, RTL support, and lightweight JS enhancements (theme switcher + lazy-loading).

Installation
- Place the theme folder in `themes/` within your Drupal project (composer-managed or web root).
- If starting a new Drupal 10 project use Composer:

```bash
composer create-project drupal/recommended-project mysite
cd mysite
# move or clone this theme into web/themes/custom/bootstrap_responsive_drupal
```

- Enable with Drush:

```bash
drush theme:enable BootstrapResponsiveDrupal
drush config-set system.theme default BootstrapResponsiveDrupal
```

Notes & Build
- The theme references Bootstrap 5 via CDN in `bootstrap_responsive_drupal.libraries.yml` for quick setup. For production, consider installing Bootstrap locally via npm and update libraries to local assets.
- SCSS sources are in `scss/` — compile them into `css/theme.css` during your build (e.g., node-sass or Dart Sass).

Build (optional, recommended for production)
-----------------------------------------
This theme includes a small npm-based build to compile SCSS and minify JS. From the theme root run:

```bash
cd themes/bootstrap_responsive_drupal
npm install
npm run build
```

After running the build:
- Compiled and minified CSS will be placed in `css/` (`theme.css` overwritten, compressed).
- Minified JS will be output as `js/scripts.min.js` (leave `js/scripts.js` as the source during development).

For production, replace CDN Bootstrap with locally managed assets and update `bootstrap_responsive_drupal.libraries.yml` accordingly.


Accessibility & RTL
- Templates include skip links, semantic landmarks, ARIA attributes on controls (navbar toggler, theme toggle), and focus outlines.
- RTL is supported; the theme adds `dir-rtl` classes and uses logical CSS where possible.

Performance
- JS is lightweight and uses IntersectionObserver for lazy-loading.
- For production minify `css/theme.css` and `js/scripts.js` and enable image optimization.

Files
- [bootstrap_responsive_drupal.info.yml](bootstrap_responsive_drupal.info.yml) - theme metadata
- [bootstrap_responsive_drupal.libraries.yml](bootstrap_responsive_drupal.libraries.yml) - libraries and external CDN links
- [bootstrap_responsive_drupal.theme](bootstrap_responsive_drupal.theme) - preprocess functions
- templates/ - Twig templates: `page.html.twig`, `node.html.twig`, `block.html.twig`, `page--search.html.twig`

Demo & Screenshots
- Use Browsersync or a local Drupal instance and resize the browser: mobile (col-12), tablet (col-md-6/8), desktop (col-lg/xl). Recommended preview: Browser DevTools device toolbar or Live Server.
