# diptera-site

Static pages for Diptera, served at https://diptera.olibrauma.com by Cloudflare Pages.

| Path | Page |
|---|---|
| `/` | Top page (English) |
| `/ja/` | Top page (Japanese) |
| `/core/` | Diptera Core (English) |
| `/ja/core/` | Diptera Core (Japanese) |
| `/privacy/` | Privacy policy (English) |
| `/ja/privacy/` | Privacy policy (Japanese) |
| `/legal/` | Legal notice under the Act on Specified Commercial Transactions (English) |
| `/ja/legal/` | 特定商取引法に基づく表記 (Japanese, the official one) |

No build step: the files are served as they are. Cloudflare Pages reads `_headers` for the response headers.

The Content-Security-Policy in `_headers` allows no inline styles or scripts. Keep CSS and JavaScript in `assets/`
and use classes instead of `style` attributes. Fonts come from Google Fonts, which the policy allows.

| Asset | Used by | Contents |
|---|---|---|
| `base.css` | all pages | Design tokens with defaults, header, hero, buttons, cards, footer |
| `mock.css` | all pages | Phone mock; dark by default, themed through the `--m-*` tokens on `.phone` |
| `diptera.css` | `/`, `/ja/` | Light theme and light phone, features, use cases, pricing |
| `core.css` | `/core/`, `/ja/core/` | Green-black theme with a glow, the shell block |
| `site.js` | all pages | Button ripple, header border on scroll |
| `mock.js` | all pages | Rows arriving in the phone mock |

Load the stylesheets in the order `base.css`, `mock.css`, then the page's theme. The theme sets the tokens
(`--bg`, `--fg`, `--accent`, `--key`, …) and adds page-specific rules. Japanese-only adjustments, such as
the wider line spacing, are `:lang(ja)` rules in the theme, so both languages share one stylesheet.

The phone mock markup is repeated in each page. `mock.js` finds it by its classes and reads its language
from `data-locale` (`en-US` or `ja-JP`) and `data-next` (the countdown label) on `.phone`.

When the policy changes, change both languages, update the effective date, and keep the in-app summary
(`privacy_summary_*` in the Diptera app) consistent with it.

When the price, the trial, or the refund handling changes, change both languages of the legal notice and update its date.
