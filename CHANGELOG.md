# Changelog

## Unreleased | v2 local review copy

This version combines the local v2 with the JSON export, display checks and
issue form from [draft PR #1](https://github.com/AMBRA7592/rendering-as-audit/pull/1)
(`bfb0785`). It retains the preferred paper citation, DOI and ORCID from
`main` (`f989ee2`). The paper and the public demonstration have not been
revised by this local work.

### Comparison and evidence

- Calculate each composite from nine scores in hundredths. Show the difference
  and how much line 9 contributes. Both columns use a common scale up to 0.18.
- Derive the two line-9 markers from three explicit judgments per case. The
  rule interprets Figure 1 and the original rationales. The other 16 records
  remain unassessed.
- Show author source summaries and confidence alongside each record. Support
  keyboard, pointer and touch inspection.
- Keep personal scope annotations separate from the original records. Filters
  never change the full totals. Scope and bias inspection remain partial
  (Table 3, §6.3).
- Distinguish E-1's reported seal and scheduled review from a documented
  review result. No outcome is assigned.

### Checks and export

- Run six checks on the full comparison at load. Disable export on failure.
- Provide a JSON preview and download of the same complete illustration,
  excluding filters and personal notes. Export the rule as data, not code.
- Add browser regression tests and an issue form for reporting observable
  discrepancies. These tests do not measure reviewer performance.

## Original demonstration | April 2026

[Source snapshot](https://github.com/AMBRA7592/rendering-as-audit/blob/56fe18b2235115f295af06a1a8b6c044c40ec691/index.html)
for the component records and forecast shown in this revision.
