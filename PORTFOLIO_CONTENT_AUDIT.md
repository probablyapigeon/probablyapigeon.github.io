# Portfolio content and privacy audit

## Existing site

The original site was a single HTML page with interactive operator-field and path animations (`portfolio.js`), an essay on inspectable agents and symbiosis, two downloadable XC examples, and an evidence note. Its HTML is preserved as `legacy.html`; CSS, JavaScript, examples and `glass-box-evidence.md` remain. Public identity/contact strings in the legacy copy were replaced with the requested pseudonym and GitHub profile. Historic `/#work`, `/#glass-box`, `/#lab` and `/#about` links redirect to the corresponding legacy fragments when JavaScript is enabled. Original exact files remain in the Git parent revision. `.nojekyll` remains unchanged.

## Sources and claim boundaries

| Page | Source / status |
|---|---|
| Glassbox Lonk | Public `probablyapigeon/GLASSBOX_LONK` README and public route-word assay. Native DynamicMF, the bundled XC replay and synthetic studies are explicitly distinct. |
| Telescope | Public `psychophysical_oscilloscope_lonk` source and README; local instrument audit findings are labeled as local. Geometry is a mapping; browser pixel validation remains open. |
| XEMBRA | Public `fullxembra` and XC repositories. Different implementations are not presented as one executable. |
| Termux | Public `society_art_xembra_termux/research/forecast-guard/README.md` and `termux-result.json`; device timing is attributed to one user-run aarch64 device. |
| Adaptive reservoir | Local experiment and specification audit; public reproduction package has not been approved or included. Conditional certificates and negative results are labeled. |
| Luanti | Local prototype only; bridge limitations and incomplete verification are disclosed. No private game save or raw telemetry is included. |

Visuals: `assets/scope.png` is a manually reviewed screenshot of the local Jarvis Scope containing modeled values and no visible private conversation or contact information. `assets/architecture.svg`, `assets/lonk-telescope.svg` and `assets/route-word-evidence.png` come from the public Glassbox repository; `assets/pickup-replay.png` comes from its public README assets. The original Scope simulation assets are from the public psychophysical-oscilloscope repository and retain the bundled Three.js license. The original live-agent service endpoints are not enabled in the static demo.

The new pages use the public pseudonym and link only to the public GitHub profile for contact. No résumé or LinkedIn has been asserted. No private research archive, live save, conversation, API key or raw telemetry was copied into the site. Local research summaries are not described as independent external replication. The previous public site and its pinned research links remain accessible, but its historical claims should be understood in their original context.

## Inventory

New: `engineering.html`, `research.html`, `art.html`, `demos.html`, `about.html`, `contact.html`, six `projects/*.html`, `lab.css`, `favicon.svg`, `legacy-hash.js`, `legacy.html`, `build_portfolio.py`, `verify_site.py`, `assets/`, `demos/scope/`, `preview-screenshots/`, this audit, and `WEBSITE_TESTING_REPORT.md`. Updated: `index.html`, `README.md` and `portfolio.css` (a legacy return link). The old landing-page HTML is preserved, with privacy substitutions, at `legacy.html`. No existing artwork or XC example was deleted.

The Scope screenshot was included for review in this portfolio branch. GitHub Pages production deploys from `main`; a branch push alone does not update the production site.

## Reconciliation with newer main-branch artwork

Before the approved merge, the portfolio was reconciled with later public updates on `main`. The refreshed legacy page preserves the newer Glassbox evidence section and all 14 original gallery entries. The main gallery now links to and embeds those works, including the locally hosted Fractal Algebra Lab and Gaussian / Sobolev manifold; the other hosted interactive pieces continue to depend on their original external services. Historic `/#math-art`, `/#journey` and `/#lonk-experiments` fragments redirect to the corresponding legacy sections. The original public identity and contact substitutions also apply to the refreshed legacy page.
