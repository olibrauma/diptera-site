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
Each mock script reads its language strings from the `data-locale` and `data-next` attributes of its `<script>` tag.

When the policy changes, change both languages, update the effective date, and keep the in-app summary
(`privacy_summary_*` in the Diptera app) consistent with it.

When the price, the trial, or the refund handling changes, change both languages of the legal notice and update its date.
