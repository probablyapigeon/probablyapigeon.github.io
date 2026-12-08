# Website testing report

Local preview: `http://127.0.0.1:8765/` (Python standard-library HTTP server bound to localhost). Development branch: `portfolio-laboratory-20261208`.

## Executed checks

- `python build_portfolio.py`: generated 13 portfolio pages.
- `python verify_site.py`: 15 HTML pages, 235 local references, zero missing local files/fragments, missing image-alt attributes, duplicate IDs, missing titles, or incorrect H1 counts.
- HTTP HEAD checks: 13 unique GitHub project/profile links in the HTML returned 200 during this review. A 200 response does not validate every claim or future link availability.
- In-app browser: homepage and Glassbox case-study accessibility trees rendered; navigation to the case study worked. The legacy operator-order control changed its selected state. The Scope static simulation rendered its accessible controls and reported simulation mode. No console errors were reported in the checked legacy, Scope and case-study views.
- Mobile viewport override: 390 × 844 CSS pixels. The homepage document width was 375 CSS pixels against a 390-pixel viewport. Chrome device emulation was also inspected at 400 CSS pixels; the navigation now wraps so every section is visible. These are browser-emulation checks, not a physical-device or screen-reader audit.
- Captured a desktop browser view in `preview-screenshots/desktop.png` and the full page at an emulated 400-CSS-pixel width in `preview-screenshots/mobile-final.png`. The earlier `mobile.png` is retained as an intermediate capture. Chrome initially reported a missing `favicon.ico`; an explicit SVG favicon was added and the reloaded Chrome console showed no errors (four warnings were present).
- Reviewed the selected screenshot and verified it contains modeled Scope values rather than chat or contact information. New pages do not include direct email, résumé, LinkedIn, private archives or live saves.

## Incomplete checks

In-app browser screenshot capture repeatedly timed out; native Chrome supplied the screenshots instead. The bundled `assets/scope.png` is an existing project screenshot, not a screenshot of this portfolio. Full browser compatibility, pixel-level accessibility, performance profiling, and all features of the original artwork remain incompletely verified. Basic legacy controls and Scope simulation were exercised as described above.

The original operator-field animation already responds to reduced-motion settings; the static Scope copy now starts paused when reduced motion is requested. A complete assistive-technology and contrast audit has not been performed. These checks were performed against the local preview before any deployment or merge.
