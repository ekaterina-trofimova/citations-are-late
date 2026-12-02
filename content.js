// Editable content for the project page. Edit this file, commit, and GitHub Pages updates.

window.CONTENT = {
  // Link to the paper PDF once it is public (leave "" to hide the button).
  paperUrl: "",
  dataUrl: "https://doi.org/10.5281/zenodo.22160252",
  codeUrl: "",            // e.g. "https://github.com/<org>/<repo>"

  // ---- Pre-registered live prediction --------------------------------------
  // Fill in BEFORE the workshop. Publish the statement text exactly as written
  // here; the page computes its SHA-256 so anyone can verify it later.
  // Also put the hash in a dated public commit / Zenodo record (`registeredAt`).
  prediction: null,
  /* Example shape (do not use as a real prediction):
  prediction: {
    statement: "Exact text of the prediction, including the field, the incumbent belief, the signal and the date range.",
    registeredAt: "2026-12-05",
    registeredWhere: "https://github.com/<org>/<repo>/commit/<sha>",
    status: "open"  // "open" | "confirmed" | "refuted"
  },
  */

  // ---- Worked examples: abstract → verbatim quote → label ------------------
  // Take them from the released annotations (Zenodo). Leave [] to hide the section.
  examples: [
    /* {
      arxiv: "1409.0473",          // arXiv id
      title: "Paper title",
      year: "2014-Q3",
      quote: "verbatim span from the abstract",
      label: "assumes",            // "assumes" | "contests" | "stresses" | "departs"
      note: "optional one-line explanation"
    } */
  ],
};
