# Rendering as Audit — Public Demonstration

Interactive companion artifact to the working paper:

**Rendering as Audit: Interactive Visualization as Methodological Verification for Composite-Index and Expert-Coded Research**
Amadeus Brandes (2026). SSRN Working Paper 6612663.

- 📄 Paper: <https://papers.ssrn.com/sol3/papers.cfm?abstract_id=6612663>
- 🔬 Live artifact: <https://ambra7592.github.io/rendering-as-audit/>

## What this is

A single-page interactive tool demonstrating the paper's five design principles for embedding verification logic in the rendered output of scored-measurement research. The page implements:

1. **Decomposition visibility** — the composite κ score is rendered as its nine-component decomposition by default, and κ itself is *computed at render time* as the sum of the rendered components (never hard-coded)
2. **Source provenance at the measurement point** — hover, click, or keyboard-focus the confidence indicators to inspect the source base behind each component score
3. **Protocol logic embedded in rendering** — the merged-unresolved (†) flag is **derived by a protocol rule encoded in the page's script** (`PROTOCOL.MU.applies`) from recorded ambiguity facts; no flag is stored in the data
4. **Cross-case comparison** — Rwanda and Egypt rendered side by side at the component level, mirrored columns, shared axis
5. **Falsification criteria as testable conditions** — a sealed prediction with time-stamped disconfirmation criteria, review cadence, and a dated review log

All scored values, confidence levels, flag placements, and the E-1 prediction are **identical to Figure 1 and §4 of the paper** — the artifact tracks the paper, never the other way around. A self-audit panel on the page checks this correspondence (among other refutation conditions) on every load.

## What this artifact claims — and what it does not

The paper's §6 defines eight canonical audit tasks (A1–A8). Per §6.3, affordance claims must be scoped before they can be audited. This artifact's claims:

| Task | Name | Status here |
|------|------|-------------|
| A1 | Component plausibility | ✅ Delivered (two-case scale) |
| A2 | Source support | ✅ Delivered |
| A3 | Protocol compliance | ✅ Delivered — flags derived from an encoded rule, auditable via View Source |
| A4 | Cross-case consistency | ✅ Delivered (two-case scale) |
| A5 | Confidence calibration | ✅ Delivered |
| A6 | Scope appropriateness | ⛔ Out of scope — panel-level task; the paper itself (§6.3) notes it requires principles beyond the current set |
| A7 | Prediction-failure traceability | ✅ Delivered |
| A8 | Systemic bias detection | ⛔ Out of scope — panel-level task, same §6.3 caveat |

The full diagnostic tool described in §4 of the paper (multi-case panel, 5×5 coupling matrix, four scalar diagnostics) is **not** part of this public demonstration.

## How to use

Open the [live demo](https://ambra7592.github.io/rendering-as-audit/). Hover, click, or Tab+Enter on confidence dots (●●●) to see source lists. Do the same on the † marker on line 9 to see the protocol rule that derived the flag and the recorded finding that triggered it. Esc clears the inspector. A machine-readable JSON view of the rendered data (components, protocol rules, prediction registry) is available at the bottom of the page.

## How to refute

The paper (§9) invites readers to treat any gap between claim and implementation as a refutation available through inspection. This repository operationalizes the invitation:

- The page's **self-audit panel** executes the refutation conditions in your browser on every load (κ equals the sum of rendered components and the paper's published values; flags are rule-derived, never hand-set, and fire exactly where the paper records them; every score exposes provenance; the registry is complete and dated).
- The **source is the methodology** (Principle 3): View Source shows the data, the protocol rule, and the aggregation logic in one embedded script — no build step transforms them.
- If a check fails in your environment, or you find a claimed affordance undelivered, please [file a refutation report](https://github.com/AMBRA7592/rendering-as-audit/issues/new?template=refutation-report.yml).

## Relationship to the paper

The paper argues that for composite-index and expert-coded research, verification should be embedded in the rendered output rather than separated into appendices and codebooks. This page is the paper's own test case: if the affordances **this artifact claims** (tasks A1–A5 and A7, at two-case scale — see the table above) are not delivered, the implementation is refuted by inspection. Tasks A6 and A8 are excluded by the paper's own scoping in §6.3, so their absence here refutes nothing.

This repository deliberately does not extend the paper: no additional cases, no panel view, no coupling matrix, no new methodological claims. Changes to this artifact are logged in [CHANGELOG.md](CHANGELOG.md) with the paper section that motivates each change, and the repository's commit history is the public timestamp record for the artifact (including the prediction registry).

## Citing

Please cite the **paper** for the argument and the **artifact** for the implementation — see [CITATION.cff](CITATION.cff) (GitHub renders a "Cite this repository" button from it).

> Brandes, A. (2026). *Rendering as Audit: Interactive Visualization as Methodological Verification for Composite-Index and Expert-Coded Research*. SSRN Working Paper 6612663. https://papers.ssrn.com/sol3/papers.cfm?abstract_id=6612663

## Technical

Plain HTML + CSS + vanilla JavaScript in a single file. No build step, no framework, no dependencies, no tracking — enforced by a Content-Security-Policy that blocks all network requests, so the claim is checkable, not just asserted. The source code is the methodology (per Principle 3 of the paper). Keyboard-operable and screen-reader-labelled (the comparison grid carries table semantics; the inspector is a live region).

## License

[MIT](LICENSE).
