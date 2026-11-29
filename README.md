# diptera-site

Static pages for Diptera, served at https://diptera.olibrauma.com by Cloudflare Pages.

| Path | Page |
|---|---|
| `/` | Top page |
| `/privacy/` | Privacy policy (English) |
| `/ja/privacy/` | Privacy policy (Japanese) |

No build step: the files are served as they are. Cloudflare Pages reads `_headers` for the response headers.

When the policy changes, change both languages, update the effective date, and keep the in-app summary
(`privacy_summary_*` in the Diptera app) consistent with it.
