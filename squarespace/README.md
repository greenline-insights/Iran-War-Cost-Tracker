# Squarespace snippets

Canonical copies of everything pasted into the tracker page
(<https://www.greenlineinsights.com/cost-of-iran-war>). Edit here first, then
paste the **whole file** into Squarespace, so the repo always matches the page.
HTML comments at the top of each file are invisible on the page and safe to
paste.

| File | Where it goes on the page | Element IDs |
|---|---|---|
| `header-injection.html` | Page Settings → Advanced → **Page Header Code Injection** (never a Code Block) | — (styles + script for everything below) |
| `block-1-last-updated.html` | Code Block in the hero, under the subtitle | `gl-last-updated` |
| `block-2-oil-price.html` | Code Block in "Economic Costs to Date", above the Running Tab | `gl-oil-price-increase` |
| `block-3-running-tab.html` | Code Block right below block 2 | `gl-ticker` |
| `block-4-impacts.html` | Code Block in the impacts section (formerly "Projected Losses through 2026") | `gl-household-ticker`, `gl-gdp-ticker`, `gl-jobs-ticker` |
| `text-methodology-costs.md` | Methodology **text** block: its "Economic Costs to Date" subsection | — |
| `text-methodology-impacts.md` | Methodology **text** block: replaces its "Projected Losses through 2026" subsection | — |
| `dashboard-embed.html` | Code Block on any page that should show the pilot dashboard | `gl-dashboard` |

Rules:

- The header script does nothing unless `#gl-ticker` (block 3) is on the page.
- Each element ID may appear **once** on the page.
- Code Blocks hold HTML only; all script lives in the header injection.
- Numbers inside the blocks are placeholders shown until the script runs.
