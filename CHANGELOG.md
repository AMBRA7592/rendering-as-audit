# Changelog

All notable changes to the public artifact. Every change is annotated with the paper section that motivates it — the artifact tracks the paper (Brandes 2026, SSRN 6612663), never the other way around. The repository's commit history is the public timestamp record for these entries.

## [Unreleased] — alignment and elevation pass (2026-07-16)

### Fixed (paper-alignment)

- **Merged-unresolved flag is now genuinely protocol-derived.** Previously the † flag was a hand-set data attribute (`flag: "MU"`), while the page and the paper (§3.3, §4) state the flag is "not manually applied" but "a protocol-generated rendering consequence" — a gap a view-source auditor could read as the artifact failing its own Principle 3 test. The ambiguity-handling rule is now encoded as an executable condition (`PROTOCOL.MU.applies`); the data records only findings (single dominant institution, sub-allocation unresolvable), and all markers are derived at render time. (§3.3, Table 1 row 3, §4)
- **κ is now computed, not hard-coded.** The composite values were HTML literals; they are now computed at render time as the sum of the nine rendered components, with the paper's published values (0.58 / 0.61) retained as fixtures the self-audit checks against. (§3.1, Table 1 row 1)
- **Refutation wording scoped to the artifact's actual claims.** README and page previously invited evaluation against "the affordances claimed in §6" wholesale; the paper itself (§6.3) scopes tasks A6 and A8 as beyond the current principle set. The artifact now states its coverage precisely (A1–A5, A7 at two-case scale) and marks A6/A8 out of scope. (§6.3)
- **Bar rendering: fixed, documented axis (0–0.20).** The previous scale factor let the largest value (Egypt line 9, 0.18) overflow its 160px container by 2px; bars now use a declared shared axis with an overflow guard, noted in the legend. (§3.4 — comparability requires aligned axes)
- **Prediction-registry status is now dated and provenance-honest.** "As of rendering date" (ambiguous on a static page) replaced by an explicit as-of date tied to the registry's last substantive update, plus a review log distinguishing what predates the public artifact from what is publicly verifiable via commit history. (§3.5, §5)

### Added

- **Self-audit panel: executable refutation conditions.** Six checks run in the browser on every load — decomposition rendered by default; κ equals component sum and the paper's published composites; every score exposes provenance; flags are rule-derived (never hand-set) and fire exactly where Figure 1 records them; columns are aligned; the registry is complete and dated. Framed per §6.3 as affordance tests, not rigor tests. (§9 invitation, §5 limits)
- **Scope-of-demonstration section** on the page (in/out of scope, incl. the §4 full tool's coupling matrix and scalar diagnostics). (§6.3)
- **Bidirectional linking to the paper:** SSRN links in header, intro, and footer; citation block; `CITATION.cff` with the paper as preferred citation.
- **Machine-readable JSON view** of the rendered data (components, protocol rules with serialized predicates, prediction registry, derived flags), serialized from the live objects so the export provably matches the rendering.
- **Accessibility:** keyboard operation (Tab/Enter/Space, Esc clears), ARIA table semantics for the comparison grid, live-region inspector, visible focus styles, mobile column labels, `noscript` notice.
- **Content-Security-Policy** blocking all network requests — the "no tracking, no dependencies" claim is enforced, not just asserted.
- **Refutation-report issue template** operationalizing the paper's §9 invitation.
- `CHANGELOG.md` (this file) as the anti-drift mechanism between artifact and paper.

### Unchanged (deliberately)

- All scored values, confidence levels, flag placements, case labels, and the E-1 prediction content — identical to Figure 1 / §4 of the paper.
- Visual design language, single-file architecture, no-dependency stance, MIT license, and the live URL cited in the paper (§9).

## [paper-baseline] — 2026-04-20

State of the artifact referenced by the April 2026 SSRN working paper (commits `46a8073` … `88b022e`): initial public demonstration of the five audit-model principles (compare view, inspector, prediction registry, README, MIT license).
