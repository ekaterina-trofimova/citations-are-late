# Citations Are Late — project page

Static page for the NeurIPS 2026 AI for Meta-Science poster. There is no build step and nothing to install.

## Files

| File | What it is | Edit? |
|---|---|---|
| `index.html` | The page: text, styles and charts. | Only to change text. |
| `content.js` | Paper and code links, the pre-registered prediction, and worked examples. | **Yes — this is the file to edit.** |
| `data.js` | Quarterly series for the charts. They are digitized from the paper figures. | Replace them with the exact released series when you can; keep the structure. |

## Publish on GitHub Pages

1. Create a public repository, for example `citations-are-late`.
2. Put these three files (plus this README) in the root of the repository and push to `main`.
3. Go to **Settings → Pages → Build and deployment**. Set Source to **Deploy from a branch**, Branch to **main**, and folder to **/ (root)**. Save.
4. After about a minute the page is live at `https://<user-or-org>.github.io/citations-are-late/`.
5. Put that URL in the poster's QR code.

Your own domain is optional. Under Settings → Pages → Custom domain, add a CNAME record pointing to `<user-or-org>.github.io`.

## Before the workshop

- **Prediction.** Fill in `CONTENT.prediction` in `content.js`. Commit it, and record the date and commit URL in `registeredWhere`. The page shows the SHA-256 of the statement and lets anyone re-check it. Never edit the statement after publishing; publish a new one instead.
- **Examples.** Add 3–5 entries to `CONTENT.examples`, taken from the released annotations. Each needs an arXiv id, a verbatim quote and a label. The section stays hidden while the list is empty.
- **Paper and code links.** Set `paperUrl` and `codeUrl`; their buttons appear automatically.

## Test locally

From this folder, run `python3 -m http.server 8000`, then open http://localhost:8000.
