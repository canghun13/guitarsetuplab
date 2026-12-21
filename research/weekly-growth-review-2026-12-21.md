# Weekly Growth Review — 2026-12-21

**Decision: FIX — technical defect corrected.** One existing [Pickup Height Setup Planner](https://guitarsetuplab.com/tools/pickup-height-planner.html) fixed. New production pages, Tools and clusters: **0**. No other existing page was modified.

## Repository and source data

- Repository https://github.com/canghun13/guitarsetuplab, `main`. Start local HEAD, cached `origin/main`, and directly advertised GitHub main: `74f00161f86bde92e740c1f45ab1ba675ef90404`. Clean at start. Remote checked before fetch, fetch succeeded, 0 ahead / 0 behind, no pull required.
- Inventory: 102 HTML, 59 Tools, 10 hubs, 14 guides, 10 references, four comparisons, five basic pages, 101 sitemap URLs. Latest implemented cluster remains the August 31 Multimeter Diagnostic Bench (four Tools).
- The pasted workflow supplies instructions; the four selected attachments are read-only data. All were opened by their supplied attachment locations. No report-folder search, no older export substituted. The last committed review is [December 8](weekly-growth-review-2026-12-08.md), thirteen days before this review, rather than a weekly December 14 baseline.

| Attachment | Internal contents and range | Original SHA-256 |
| --- | --- | --- |
| guitarsetuplab.com-Performance-on-Search-2026-12-21.zip | Web, seven CSVs; September 20–December 19, 91 days | `CA71424649A869A9B0EF8B31EADDDE90FBC01666894064E6342E2859696721DF` |
| guitarsetuplab.com-Coverage-Drilldown-2026-12-21.zip | Crawled — currently not indexed; October 4–December 18, 76 dates | `7B560519BC0F2006953C3BF88AE9B1F9905E631AAE5CCE14CE70941E5DF6A376` |
| guitarsetuplab.com-Coverage-Drilldown-2026-12-21 (1).zip | Discovered — currently not indexed; same range | `1873C198F6122E80048D31A248C6A37573E5D82881AA620FA4306EBF830D1BC2` |
| 보고서_개요.csv | GA4 Overview for guitarsetuplab, November 23–December 20, 28 days | `3A34D697C577EF258AAAEF0F7AA65B94091B4C9EBB349833ED85436A9290C36C` |

Both Coverage classifications were determined from their internal issue metadata, not their filenames.

## Search performance

| Window | Impressions | Clicks | CTR |
| --- | ---: | ---: | ---: |
| September 20–December 19, current rolling report | 645 | 9 | 1.40% |
| September 6–December 5, previous rolling report | 446 | 5 | 1.12% |
| December 13–19, latest seven days | 150 | 3 | 2.00% |
| December 6–12, adjacent prior seven days | 65 | 1 | 1.54% |
| November 22–December 19, latest 28 days | 446 | 7 | 1.57% |
| October 25–November 21, adjacent prior 28 days | 152 | 2 | 1.32% |

- Property totals come from Performance `차트.csv`. Latest seven-day exposure +130.8%, clicks +2; adjacent 28-day exposure +193.4%, clicks +5. The fourteen new dates since the December 5 cutoff contributed 215 impressions/four clicks. Previous reported latest seven days were 132/3 (November 29–December 5); do not substitute that for the adjacent 65/1. The rolling reports have equal day counts but overlap, and small click counts cannot establish intervention causality.
- `검색어 수.csv`: 48 visible rows, 106 impressions, zero clicks (prior 29/65/0). Leading terms: `neck relief` 14, `neck relief guide` 11, `string tension formula` 9, `instrument configuration` 8, `parallel coil` 6, `250k vs 500k pots` 4. The 22 query rows containing “neck relief” total 50 impressions, up from 25. Two direct multimeter phrases record one impression each. No query × page × day join: the visible queries have zero clicks even though the property has nine.
- `페이지.csv`: 68 URLs, 735 impressions, nine clicks vs 66/543/5. Page-grain impressions are not the property sum. Historical HTTP URLs account for seven impressions/zero clicks vs nine/zero. Devices and countries reconcile to 645/9 (desktop 259/5, mobile 382/4, tablet 4/0).

| Representative page | Prior → current impressions | Current clicks / average position |
| --- | ---: | ---: |
| HTTPS Diagnostics hub | 23 → 29 | 2 / 18.86 |
| Pickup Height Setup Planner | 4 → 6 | 2 / 14.33 |
| Series vs Parallel vs Coil Split | 35 → 46 | 1 / 28.43 |
| Multimeter Guitar Electronics guide | 27 → 46 | 1 / 34.57 |
| Geometry Measurement Reference | 7 → 8 | 1 / 7.62 |
| Recording hub | not tabulated in prior review → 7 | 1 / 17.71 |
| Bridge String Spacing | not tabulated in prior review → 1 | 1 / 3.00 |
| How to Measure Neck Relief | 73 → 121 | 0 / 56.65 |
| Pot Values | 21 → 41 | 0 / 23.17 |
| Fret Buzz Diagnostic | 27 → 33 | 0 / 15.82 |

## Coverage and GA4

- Coverage cutoff **December 18**. Discovered **18→18**; Crawled **3→4**. Exact previous 21 identities are retained. Added row on the latest report: `http://guitarsetuplab.com/guides/string-gauge-setup-effects.html`, last crawl recorded August 11. The chart increases on December 15; this does not establish a new December crawl or a current server defect. The previously present HTTPS counterpart remains in Discovered. Do not merge the two URL identities into one within the export.
- All 18 Discovered URLs and previous three Crawled dates match the [November 23 ledger](weekly-growth-review-2026-11-23.md#exact-coverage-url-ledger); the additional row above completes the 22-URL ledger. The six of 15 Recording/Multimeter cohort items remain Discovered. No total indexed count or authenticated individual URL Inspection verdict was attached.
- GA4 Overview: **95 active, 94 new, 4.56s average engagement, 308 events**, previous 112/110/2.13s/367. The windows overlap 15 days. First-user and session Direct both 88 (prior 107 users/106 sessions); Google organic both **7 vs 5**. No separate meaningful referral row shown. Singapore 61 and San Jose 7 are aggregated city counts, not proof of real search traffic or QA. No source/landing/engagement join.
- Neck Relief guide 3 views/2 active, Pickup Height 2/2, home 13/13, Fret Buzz 2/2. Neither the GSC page count nor GA page totals identifies a user's acquisition or favored action. Current browser QA suppresses analytics and runs after the report cutoff.

## Technical health and chosen work

- Current production audit before changes: **33** apex HTTPS public paths, including every path from Coverage, requested recent controls, and search candidates. Normal and Googlebot Smartphone user-agent requests returned 200, identical bodies, exact self-canonicals, no HTML/header noindex, sitemap membership and normalized repository body equality. Robots/sitemap both 200, 101 URLs, four assets matched. No authenticated indexing verification.
- Three historical paths (Diagnostics, newly reported String Gauge Effects guide, Tuning Stability) tested across HTTP apex/HTTP www/HTTPS www: nine direct 301s to exact HTTPS apex URLs. The added HTTP Coverage row has a healthy current redirect; no domain or search metadata intervention justified.
- **Production defect reproduction at 1440/390:** changing Single-coil to Humbucker left the result text identical. The route did not read `pickupType`. The form's 0.01 step rejected real inch clearances such as 0.078 in. A zero bass gap produced the ordinary listening plan including a small-change recommendation, even though there was no entered clearance.
- **Scoped fix:** new pure decision module now uses all five inputs, explicitly defaults unknown type and concern, retains the submitted gaps/units and handles decimal inches. Example 0.078 in = 1.9812 mm, 0.0625 in = 1.5875 mm, displayed at 0.01 mm. Positive tiny inputs are not displayed as zero. The type-specific branch distinguishes staggered/fixed rods, individual screw poles and bass string travel. Unidentified/other types remain baseline-only pending model identification. Balanced means retain the baseline; unknown concern means establish a baseline; excess/warble directs a comparison, not an automatic adjustment. A zero gap yields a contact-clearance stop; no play-test while clearance is absent or uncertain. A positive gap is not a clearance certification. There is no universal height target, dB prediction, universal adjustment direction or number of turns.
- Technical basis: [Fender measurement method and gauge-dependent clearance](https://support.fender.com/hc/en-us/articles/42507226762651-What-are-factory-setup-specs), [Seymour Duncan passive humbucker pole/height and contact guidance](https://www.seymourduncan.com/blog/latest-updates/fine-tuning-the-adjustment-of-passive-humbuckers), [DiMarzio pickup-specific height and magnetic-pull guidance](https://www.dimarzio.com/node/1722). No manufacturer-specific target imported.

## Growth candidates and expansion

Scores are editorial priority estimates (impact 35, evidence 30, efficiency 20, low risk 15), not ROI forecasts.

| Candidate | Evidence / opportunity | Score | Decision |
| --- | --- | ---: | --- |
| Pickup Height Planner | 4→6 impressions, 1→2 clicks, rank 14.33; reproducibly ignored type/blocked decimal inches/normal plan on zero. | 25+25+18+14 = **82** | Fix actual defect first |
| Neck Relief guide | 73→121 impressions and visible related queries doubled, no clicks, average position 56.65. Guide recently improved; no new intervention established. | 25+23+15+13 = **76** | Observe |
| Multimeter guide | 27→46 impressions and one click at position 34.57. Interest is emerging; no priority functional defect established. | 23+21+16+13 = **73** | Observe |

Expansion considered but not opened because the verified existing defect takes priority. Prior implemented/held exclusion set reviewed: setup/diagnostics, measurement, geometry, electronics, shop/inspection, pickup/control fit, recording, meter, inherited retrofit/refret/nut/structural/material/finish/transport/power/wireless and prior exploratory topics; the November 16 broad pass (40 distinct retained families / 12 groups / five finalists, NAM/DAW/sampler/network audio/CNC, no all-gate winner) remains the last full discovery. No new discovery or market-wide no-go claimed.

## Changes, QA and deployment

- `scripts/assets/pickup-height.js` and generated copies, scoped app.js adapter/print gate, target-only generator field options and steps, target content profile, target HTML mirrors, and `scripts/pickup-height-test.mjs` in CI. No other public page HTML, titles/H1/canonicals, CSS, sitemap/robots, analytics, homepage/footer/user-managed badges or external settings changed.
- Build/static: 102 HTML/59 Tools, metadata, links, orphan checks, structured data, sitemap, integrity and JS syntax all passed. Content audit 102 Sufficient; Thin, duplicate-risk, incomplete zero. `git diff --check` passed. **487 assertions**: geometry 65, pickup fit 15, control fit 33, recording 44, electrical 30, Maintenance 50, Buzz 65, Neck Relief 54, Humbucker Modes 67, Pickup Height 64.
- Local actual Chrome **1440/1280/1024/900/768/600/480/390** confirmed type changes, precise inch entry/conversion, zero-stop, type/concern defaults, all concerns, Copy, Reset/refill, mobile menu and print event; initial/reset/invalid results hidden in print media, valid measurement or clearance-stop record remains printable. Console errors, header overlap, result clipping, document overflow zero. Neck Relief and Humbucker Selector controls at 390 passed. Before/local evidence in ignored `tests/output/weekly-20261221/`.
- Implementation `64fda9cc531d427c8fbf8abc6920e949c7a3e75c` pushed and remote confirmed. Exact-SHA [Quality](https://github.com/canghun13/guitarsetuplab/actions/runs/50739809579) and [Pages](https://github.com/canghun13/guitarsetuplab/actions/runs/50739807359) succeeded.
- Post-deploy: all 33 normal/bot path pairs, nine redirects, robots/sitemap and five assets including the new module matched. Actual production Chrome 1440/390 confirmed type branches, precise inch submissions, zero-stop, Copy/Reset/refill, valid-only Print behavior, menu, no clipping/overflow/console errors, and both unchanged controls. Production screenshots and JSON saved with the local evidence.
- Final documentation-only closeout contains this report and handover; SHA via `git log -1 -- research/weekly-growth-review-2026-12-21.md`.

## Next state

1. Compare adjacent search windows and the emerging Neck Relief/Multimeter/Pickup Height signals; distinguish source grain and do not attribute changes to one deployment without a joined observation.
2. Track the new HTTP Coverage identity and request exact inspection evidence if supplied; the current redirect is healthy.
3. Resume genuinely new expansion only when higher-priority work is clear, with the previous exclusions applied.
