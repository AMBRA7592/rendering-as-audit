# Rendering as Audit | v2 local review copy

Open [index.html](index.html) directly in a browser. The page is self-contained.
It needs no server, build, account, or network connection. Following a reference
link leaves the local page. This is a revision of the companion, not a revision
of the paper or a new empirical study.

## A quick audit

1. Compare the two columns. Egypt minus Rwanda is +0.03. Line 9 contributes
   +0.07 and the other eight lines offset it by −0.04. Each score is in
   hundredths; all bars use the same maximum, the largest original component.
2. Select either score on line 9. On desktop you can also hover its dots or
   dagger. Read the source summary, the three rule inputs and the original
   rationale. The conclusions are the author's, not a fresh source audit.
3. Filter to merged-unresolved. Only line 9 remains, but the full composites
   stay 0.58 and 0.61. Select Low confidence: no records match. Reset the filters.
4. Under Scope & boundaries, try a personal boundary annotation, then use
   Cases → Your scope notes → Boundary. This tests the interface, not the
   country's classification. Reset affects filters only. Reload clears notes.
5. The E-1 section preserves the forecast, disconfirmation terms and cadence.
   It does not infer a review or an outcome from the calendar.
6. Follow the check count to **Display checks**. Open **Full dataset · JSON**
   to inspect what either **Download JSON** link saves.

## What the download contains

The six checks run once on the full comparison before filtering. They cover
row order, scores and bar scale, totals, source-summary presence and confidence
dots, protocol markers and the historical forecast. If a check fails, the page
shows an alert and withholds the download. A pass cannot establish the adequacy
of a source, the validity of the scoring method or the outcome of the forecast.

`rendering-as-audit-v2.json` contains nine paired rows (18 records), full
totals, Egypt-minus-Rwanda differences, the rule and its inputs, E-1 and the
initial check results. The rule is a set of required Boolean values, not
executable code. Missing assessments are `null` with result `unknown`.
The scheduled September 2026 review is recorded separately from the absent
review result (`null`). The preview and file contain the same JSON, regardless
of filters, selected record or personal annotations.

## Evidence and rule

- [April 2026 working paper](https://doi.org/10.2139/ssrn.6612663):
  §3.3, §4 and Figure 1 (printed pp. 9–11), Tables 2–3, §6.3 and §9.
- [Original demonstration, fixed revision](https://github.com/AMBRA7592/rendering-as-audit/blob/56fe18b2235115f295af06a1a8b6c044c40ec691/index.html#L227-L291):
  component values, source summaries, confidence, line-9 rationales and registry
  wording. The September dates are from the demo, not independent evidence
  of registration or review. The previous undated "active" claim is not repeated.
- [Original records](tests/figure-v1.json) are a transcription of the original
  COMPONENTS array for regression tests. Its old flag fields are expected
  outputs in tests only. The page never reads that fixture.

The v2 rule is an explicit interpretation of the illustration, not a recovered
original scoring algorithm. Complete inputs must say a single institution
dominates, functions are combined, and allocation cannot be resolved, for † to
appear. A complete contrary assessment gives no marker. Missing or malformed
inputs mean **unknown**, never a negative judgment. Figure 1 and the original
rationales support encoding the three judgments for the two line-9 records.
The remaining 16 records have no supplied assessment. There is no invented
numeric threshold, automatic evidence analysis or inference from a score.
The two examples reproduce the known flags by construction; they do not
independently validate the rule.

## Coverage against Table 3

| Task | Local implementation | Evidence limit |
| --- | --- | --- |
| A1 Plausibility | All nine lines and calculated totals visible by default. | No timed reviewer study or rescoring. |
| A2 Source support | Per-cell author summaries, accessible by pointer, keyboard or touch. | Not a bibliography or a check of adequacy. |
| A3 Protocol compliance | Explicit inputs, rule, rationale and missing-data state. | No assessment of other rules or unreported inputs. |
| A4 Cross-case consistency | Paired scores, difference filters and full gap breakdown. | Two illustrated cases only. |
| A5 Confidence | Three-level legend; original high and medium ratings. | No low-rated example and no independent calibration. |
| A6 Scope | Published classification absent; separate temporary reviewer annotations. | Partial: no authoritative scope-edge rule or classifications provided. |
| A7 Prediction | Historical forecast, criteria, annual cadence and review evidence gap. | No independent seal verification, dated review finding or outcome supplied. |
| A8 Bias | Case, personal scope, confidence, protocol and direction filters. | Partial: cannot establish systematic bias from these two cases. |

In paired views, a component stays visible when either case meets **both**
confidence and protocol filters. The comparison filter then checks score
direction. Filters never alter the source data or recompute a partial κ.

## Verification

Run `node tests/check.cjs` with Playwright available to Node 20+ and its Chromium
and WebKit browsers installed. For a fresh test environment use a separate
directory for dependencies, not the public page:

```sh
npm install --prefix /tmp/raa-local-tests playwright@1.63.0
/tmp/raa-local-tests/node_modules/.bin/playwright install chromium webkit
NODE_PATH=/tmp/raa-local-tests/node_modules node tests/check.cjs
```

Local checks passed in Chromium and WebKit with Playwright 1.63.0: all 18
records against the fixture, full totals and difference, 27 combinations
of true/false/missing rule inputs, a synthetic changed score and assessment,
invalid inputs, filters, reset, scope-note isolation and reload, keyboard,
touch emulation, no external requests on page load, and overflow checks at
nine widths from 320 to 1440 CSS pixels. Both downloads were compared with
the preview, including after filtering and adding personal annotations.
Six separate in-memory faults each triggered the corresponding failed check
and blocked export. These are engineering checks, not
evidence of improved reviewer accuracy or speed. No physical-device,
assistive-technology or reviewer-use study was conducted.

The page includes Lucide icons with license text in the HTML. The original
project license and preferred paper citation accompany this local copy.
