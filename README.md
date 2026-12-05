# diptera-site

Static pages for Diptera, served at https://diptera.olibrauma.com by Cloudflare Pages.

| Path | Page |
|---|---|
| `/` | Top page |
| `/privacy/` | Privacy policy (English) |
| `/ja/privacy/` | Privacy policy (Japanese) |
| `/legal/` | Legal notice under the Act on Specified Commercial Transactions (English) |
| `/ja/legal/` | 特定商取引法に基づく表記 (Japanese, the official one) |

No build step: the files are served as they are. Cloudflare Pages reads `_headers` for the response headers.

When the policy changes, change both languages, update the effective date, and keep the in-app summary
(`privacy_summary_*` in the Diptera app) consistent with it.

When the price, the trial, or the refund handling changes, change both languages of the legal notice and update its date.
