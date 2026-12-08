# probablyapigeon / portfolio laboratory

A static, GitHub Pages-compatible portfolio for independent computational research, engineering, mathematical art, and interactive experiments. Project descriptions distinguish public code, local prototypes, reported results and open questions. The work is independently directed and AI-assisted.

## Preview locally

From the repository root:

```powershell
python -m http.server 8765 --bind 127.0.0.1
```

Open `http://127.0.0.1:8765/`. Stop the server with Ctrl+C. No backend, API key or installation is required for the portfolio and browser demos.

## Editing and verification

- `build_portfolio.py` contains shared navigation and the source content for the 13 generated portfolio pages; run `python build_portfolio.py` after editing it.
- `lab.css` styles the new pages. `legacy.html`, `portfolio.css` and `portfolio.js` preserve the prior site and its interactive operator field. Old homepage section links redirect to the matching legacy section with `legacy-hash.js`.
- `demos/scope/` is a static simulation-only adaptation of the public Spinor Scope. Its Three.js dependency and license are bundled. It does not connect to a live Lonk.
- `assets/` contains reviewed screenshots and graphics; see `PORTFOLIO_CONTENT_AUDIT.md` for sources.
- Run `python verify_site.py` to check local HTML links, fragments, image alt attributes and page structure. See `WEBSITE_TESTING_REPORT.md` for the actual checks and remaining gaps.

The portfolio does not require private research archives or live saves. Local-only research descriptions are marked accordingly; do not copy private logs, contact details or unreviewed evidence into the website. GitHub Pages deploys the `main` branch; review and explicitly approve the development branch before any push or deployment.
