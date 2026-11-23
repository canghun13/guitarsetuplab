# Weekly Growth Review — 2026-11-23

**Decision: FIX — technical defect corrected.** One existing Tool, [Neck Relief Measurement Helper](https://guitarsetuplab.com/tools/neck-relief-measurement.html), was fixed. New public pages, Tools, and clusters: **0**. No content or search change was made solely because of an indexing exclusion or a low CTR.

## Repository and evidence

- Repository: https://github.com/canghun13/guitarsetuplab, `main`. Start local HEAD, cached `origin/main`, and directly advertised GitHub main were all `f0f4380e4bca2017600d8e4f66f54e19bf783c03`. Clean at start; remote checked before fetch; fetch succeeded; 0 ahead / 0 behind, so no pull. No existing work discarded.
- Current inventory: **102 HTML pages, 59 Tools, 10 hubs, 14 guides, 10 references, 4 comparisons, 5 basic pages; 101 sitemap URLs**. Latest new cluster is still Multimeter Diagnostic Bench (August 31, four Tools). November 9 Maintenance and November 16 Fret Buzz affected existing Tools only.
- The pasted workflow supplied instructions. The four report attachments were treated as data and read by their exact names without a Downloads search or older-report substitution. Nothing was missing. The November 16 committed review and retained export are prior baseline evidence only.

| Current attachment | Internal coverage | Original SHA-256 |
| --- | --- | --- |
| guitarsetuplab.com-Performance-on-Search-2026-11-23.zip | Seven CSVs; Web, last three months; August 21–November 20, 92 days | `63B01FE1B39D3AD97CDB45EE152868C8B5E56B3BA81BCBD72790F6540F29B553` |
| guitarsetuplab.com-Coverage-Drilldown-2026-11-23.zip | Crawled — currently not indexed; three CSVs; August 28–November 16, 81 chart rows, three URL rows | `8763592549000263092DF54942F209281F118C6B52D136E558103AD1065CAFA1` |
| guitarsetuplab.com-Coverage-Drilldown-2026-11-23 (1).zip | Discovered — currently not indexed; same chart range/row count, 18 URL rows | `EFB1101B69502B248A5B127109E33C9199D7DDC30382660E35BAFF9D937AC520` |
| 보고서_개요.csv | GA4 overview; October 26–November 22; users, pages/screens, sources, activity, platform, cities, audience | `3B51AE21BFDF375A3751884EEC4D612EDF00F216D8BE735E1977D24E8F231409` |

## Search performance

Use property totals from Performance `차트.csv`. Page and visible-query aggregates below are from their own tables, not substitutes for the daily chart.

| Window | Impressions | Clicks | CTR |
| --- | ---: | ---: | ---: |
| August 21–November 20, current rolling export | 291 | 3 | 1.03% |
| August 14–November 13, prior rolling export | 286 | 4 | 1.40% |
| November 14–20, latest seven days | 19 | 0 | 0% |
| November 7–13, adjacent previous seven days | 45 | 1 | 2.22% |
| October 24–November 20, latest 28 days | 149 | 2 | 1.34% |
| September 26–October 23, adjacent previous 28 days | 37 | 0 | 0% |

Latest seven days fell 26 impressions (−57.8%) and one click. The adjacent 28-day comparison gained 112 impressions (+302.7%) and two clicks. The rolling export changed by +5 impressions and −1 click: 19/0 entered the window and 14/1 left. No clicks or impressions were revised in the 85 overlapping daily rows. These small counts do not establish a sustained trend.

| Page | Impressions, prior → current | Current clicks / average position |
| --- | ---: | ---: |
| Geometry Measurement Reference | 15 → 11 | 2 / 11.82 |
| HTTPS Diagnostics hub | 6 → 10 | 1 / 13.80 |
| String Tension Formula Reference | 62 → 57 | 0 / 66.33 |
| Fret Buzz Diagnostic | 25 → 26 | 0 / 14.12 |
| Series vs Parallel vs Coil Split | 22 → 22 | 0 / 33.59 |
| Measurement Points | 18 → 17 | 0 / 13.76 |
| HTTPS Neck Relief guide | 15 → 17 | 0 / 46.88 |
| Neck Relief Measurement Helper | 1 → 1 | 0 / 9.00 |

- Leading visible queries: `string tension formula` 13 / 73.92 (prior 12 / 70.83), `neck relief` 6 / 69.17 (prior 5 / 67.80), `buzz diagnostic` 3 / 7.67, `parallel coil` 3 / 47.67, `check intonation` 3 / 72.67, and `instrument configuration` 3 / 72.67. The 24 visible rows total 53 impressions and no clicks (prior 25 rows / 50 / 0). No joined query-to-page or day attribution is available.
- `페이지.csv`: 56 URLs, 395 impressions, three clicks versus 55 / 391 / four. The documented setup guide is 14 impressions in both exports but its one prior click is no longer in this window. Four historical HTTP rows total 18 impressions/zero clicks, still 18/zero. Devices reconcile to 291/3: desktop 228/2, mobile 60/1, tablet 3/0. Country rows also reconcile.

## Coverage and GA4

- Coverage is through **November 16**, only three days newer than November 13 despite the seven-day export gap. Discovered **18 → 18**, same 18 exact URLs and placeholder dates. Crawled **4 → 3**: all three retained identities and crawl dates are unchanged; removed `https://guitarsetuplab.com/tools/neck-relief-measurement.html` (prior last crawl August 24). No new exact URLs in either group. Neck Relief's absence from both reports does not establish that it is indexed. The prior groups and current groups have no exact URL intersection, including the HTTP/HTTPS variants of Tuning Stability. Full indexed-total and authenticated URL Inspection verdicts are unavailable.
- Two Recording Tools (DI Input Loading and Pedal Insert Headroom) and four Multimeter Tools are still Discovered: **6/15** across those two clusters' Tools and support pages. No sitemap reshuffle, bulk internal-link change or deletion was warranted from this evidence.
- GA4 overview: **116 active / 114 new / 10.05s average engagement / 404 events** versus **89 / 86 / 12.31s / 297**. The 28-day exports overlap 21 days. First-user sources: Direct 113, Google organic **2**, ChatGPT 1 (prior 86/2/1). Sessions: Direct 116, Google organic **2**, ChatGPT 1 (prior 87/2/1). The increase is predominantly Direct; no meaningful referral increase or verified search landing/engagement join.
- Page/screens view and active-user counts: Fret Buzz 17/3 from 3/2, Maintenance 10/3 from 8/3, homepage 13/13, Condition Report 3/2, Radius Matcher 2/2. November 16's verified QA overlaps the present window and these Tools. Do not interpret these rows, Ashburn 21, or Singapore 5 as popularity or confirmed bot/QA identity. Current browser QA suppressed analytics requests and is outside the export cutoff.

## Technical health and selected work

- Pre-fix live HTTP replay: **28** public paths, including all Coverage paths at HTTPS apex and relevant controls. Normal and Googlebot Smartphone user-agent requests returned matching HTTP 200 bodies, exact self-canonicals, no header or HTML noindex and sitemap inclusion. Bodies matched checked-out pages after newline normalization. This is not a Google Indexing API/Inspection verdict. Robots and sitemap matched the repo (200 and 101 sitemap URLs). The three sampled paths (Wiring Terms, Tuning Stability and Neck Relief guide), each with HTTP apex / HTTP www / HTTPS www, returned direct 301s to exact HTTPS apex. Existing app.js and buzz.js matched production.
- **Reproduced functional defect:** keeping the gap at 0.20 mm and changing Instrument alone (Electric guitar to Bass) or Buzz location alone (Open string to Above fret 12) left the result text identical in both 1440px and 390px production Chrome. The renderer read only `relief` and `unit`, contrary to the page method. The form also applied its mm-oriented `step="0.01"` to inch entry; the page's own example value `0.0079 in` set native `stepMismatch` and could not submit.
- **Fix:** the targeted renderer now retains the raw gap and existing converted value/ranges, and returns a distinct observation/check for each supported instrument and buzz location. Both unknown defaults are explicit `Not recorded`, so converting a gap never silently assumes an open-string symptom. Only this Tool's relief input accepts arbitrary decimal precision before existing numeric/range checks. The comparisons remain non-prescriptive. Maker-specific measurement-spans guidance is consistent with [Fender's measurement method](https://www.fender.com/articles/maintenance/how-to-measure-neck-relief-on-guitar-or-bass) and [StewMac's repeatability guidance](https://www.stewmac.com/video-and-ideas/online-resources/neck-building-and-repair-and-setup/neck-relief-gauge-instructions/); no maker target was imported.
- **Print contract:** the Helper uses the existing calculated-result print state. An initial, reset, or invalid result is suppressed in print; successful tickets print the recorded gap and units, recorded selections, results, and the source URL. The invalid ticket does not expose Copy or Print. No print stylesheet or unrelated Tool was changed.
- Changed implementation: `scripts/assets/app.js` plus both app.js mirrors, `scripts/build.mjs` with field overrides gated by slug, the single target HTML in both build outputs, and CI-wired `scripts/neck-relief-test.mjs`. No other public HTML, CSS, sitemap, robots, canonical, page title, navigation, analytics, contact, setup limits, or user-managed home/footer/Boost/Sell badge changed.

## Existing growth and expansion

Editorial scores are impact/evidence/efficiency/low-risk judgment, not measured ROI. A verified functional defect has precedence over an editorial candidate.

| Existing candidate | Evidence and opportunity | Score / decision |
| --- | --- | --- |
| Measurement Points reference | 17 impressions at 13.76; already describes the key datums and links to next steps. Watch for a recurring demand for cross-reading validation. | 22+18+16+13 = **69**, observe |
| Neck Relief guide | 15 → 17 HTTPS impressions, average position 46.88, and related query visible. A repeatable method and example already exist; fix the actual downstream Helper defect rather than rewrite the guide. | 21+18+16+13 = **68**, observe |
| String Tension Formula reference | 57 impressions, position 66.33; formula and detuning example already available. A complete worked substitution could help if demand improves, but the current evidence does not prioritize it. | 21+15+16+12 = **64**, observe |

Expansion was considered at triage and not opened because the reproduced Priority A defect took precedence. This is not a new search-market NO-GO or a traffic-based veto. The implemented setup/diagnostics, measurement, geometry, wiring, shop records, pickup fit, control fit, recording and multimeter benches remain excluded. Retain prior retrofit/refret/nut/structural/material/transport/power/wireless and media/software/other candidate exclusions and the November 16 ledger (40 retained problems, 12 groups, NAM/DAW/sampler/network audio/CNC finalists, no all-gate winner). No renamed or newly scored discovery candidates this week.

## QA and deployment

- Local build: 102 HTML / 59 Tools. All static link, orphan, metadata, structured data, sitemap, analytics, contact, asset/module, and JavaScript syntax checks passed. Content audit: 102 Sufficient; Thin, duplicate-risk and functionally incomplete all 0.
- Passed fixtures/assertions: geometry 65, pickup fit 15, control fit 33, recording 44, electrical 30, Maintenance 50, Fret Buzz 65, **Neck Relief 54**. `git diff --check` passed. The source and mirror changes are scoped to the one Tool.
- Local actual Chromium: **1440, 1280, 1024, 900, 768, 600, 480, 390**, screenshot and bounding-box checks; no H1/header overlap, horizontal overflow, result clipping or console error. Independently changed fields, accepted four-decimal inch entry, rejected blank, accepted true zero, ran, copied exact result, reset/refilled/ran again and checked mobile Menu. Print event and print-media checks verify the valid ticket is visible, the form remains hidden, and initial/reset/invalid tickets are hidden. Fret Buzz and String Action controls at 390 passed. Before and after screenshots and machine-readable run results are retained in ignored `tests/output/weekly-20261123/`. Physical printing was not tested.
- Implementation commit: `c2bf941d1808b3c0e3c3344f0e7d8eca7849d02d`, pushed to main and confirmed by `git ls-remote`. Exact-SHA [Quality](https://github.com/canghun13/guitarsetuplab/actions/runs/45101163222) and [Pages](https://github.com/canghun13/guitarsetuplab/actions/runs/45101162675) both succeeded.
- Print-contract follow-up: `e8a46e843501701b23f664510c7ec34051f07826`, remote SHA matched; exact-SHA [Quality](https://github.com/canghun13/guitarsetuplab/actions/runs/45101676142) and [Pages](https://github.com/canghun13/guitarsetuplab/actions/runs/45101675830) successful.
- Production after final code deployment: all 28 normal/bot path pairs, assets, robots/sitemap, and nine redirect checks passed again. Actual HTTPS Chrome at **1440/390** submitted `0.0079 in`, responded to both context inputs independently, copied the result exactly and reset/refilled/reran. Print included the chosen inputs and URL and suppressed initial/reset/error output. No console errors, horizontal overflow, clipped result, overlap, or URL mismatch. Fret Buzz and String Action controls at 390 passed; production screenshots retained with local evidence.
- The final documentation-only commit contains this verified record and the handover. No public artifact differs from the final tested code commit; use `git log -1 -- research/weekly-growth-review-2026-11-23.md` for the closeout SHA.

## Next state

1. Compare the next exact Coverage identities and cutoffs; use URL Inspection if supplied to establish current status for Neck Relief and the six retained recent-cluster exclusions.
2. Compare matched GSC daily windows and query families again. Track organic landing/engagement separately from Direct and known QA.
3. Verify follow-up Neck Relief usability only on evidence; open a new expansion search when no higher-priority fix or existing upgrade exists and the previous exclusion set has been applied.

## Exact Coverage URL ledger

### Crawled — currently not indexed

| URL | Last crawl |
| --- | --- |
| http://guitarsetuplab.com/reference/pickup-wiring-terms.html | 2026-11-04 |
| https://guitarsetuplab.com/tools/bass-setup-checklist.html | 2026-09-28 |
| http://guitarsetuplab.com/tools/tuning-stability-troubleshooter.html | 2026-08-11 |

### Discovered — currently not indexed

All 18 have export placeholder `1970-01-01`, not a real crawl date.

- https://guitarsetuplab.com/comparisons/equal-center-vs-equal-gap.html
- https://guitarsetuplab.com/comparisons/metric-vs-imperial-control-hardware.html
- https://guitarsetuplab.com/guides/diagnose-guitar-hum-safely.html
- https://guitarsetuplab.com/guides/print-actual-size.html
- https://guitarsetuplab.com/guides/string-gauge-setup-effects.html
- https://guitarsetuplab.com/guides/used-guitar-inspection.html
- https://guitarsetuplab.com/reference/fret-position-formula.html
- https://guitarsetuplab.com/tools/acoustic-guitar-setup-checklist.html
- https://guitarsetuplab.com/tools/alternate-tuning-string-selector.html
- https://guitarsetuplab.com/tools/cable-ground-continuity-checker.html
- https://guitarsetuplab.com/tools/di-input-loading-checker.html
- https://guitarsetuplab.com/tools/knob-shaft-compatibility.html
- https://guitarsetuplab.com/tools/pedal-insert-headroom-checker.html
- https://guitarsetuplab.com/tools/pickup-dcr-analyzer.html
- https://guitarsetuplab.com/tools/pickup-pole-spacing-matcher.html
- https://guitarsetuplab.com/tools/potentiometer-taper-analyzer.html
- https://guitarsetuplab.com/tools/selector-contact-mapper.html
- https://guitarsetuplab.com/tools/tuning-stability-troubleshooter.html
