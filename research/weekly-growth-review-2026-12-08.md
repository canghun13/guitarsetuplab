# Weekly Growth Review — 2026-12-08

**Decision: FIX — technical defect corrected.** One existing [Series / Parallel / Coil-Split Selector](https://guitarsetuplab.com/tools/series-parallel-coil-split-selector.html) fixed. New production pages, Tools and clusters: **0**. The affected comparison article and other existing Tools were not changed.

## Repository and source data

- Repository https://github.com/canghun13/guitarsetuplab, `main`. Start HEAD, cached `origin/main`, and directly advertised GitHub main: `2826047703b6a7ea424ef7767d7824d15b4a9ec3`. Clean, remote verified before fetch, fetch succeeded, 0 ahead / 0 behind, no pull.
- Inventory: 102 HTML, 59 Tools, 10 hubs, 14 guides, 10 references, four comparisons, five basic pages, 101 sitemap URLs. Latest added cluster remains the August 31 Multimeter Diagnostic Bench (four Tools).
- The pasted workflow was the work order. The four attached exports were read-only evidence, all accessible by the explicitly supplied attachment locations. No report-directory search or reuse of older exports as current data. The committed [November 30 review](weekly-growth-review-2026-11-30.md) supplies the previous aggregate baseline.

| Attachment | Internal data and range | Original SHA-256 |
| --- | --- | --- |
| guitarsetuplab.com-Performance-on-Search-2026-12-08.zip | Web, seven CSVs; September 6–December 5, 91 days | `CD485C77CAB7D84E6505407D1C71E68B228BA8DC49E598B2467B468847EC6A12` |
| guitarsetuplab.com-Coverage-Drilldown-2026-12-08.zip | Crawled — currently not indexed; September 14–December 4, 82 chart dates | `F48288546870858E4B9A3038DF73BEF50200B6E8A01A3773B4E377FCE74720FF` |
| guitarsetuplab.com-Coverage-Drilldown-2026-12-08 (1).zip | Discovered — currently not indexed; same chart range | `A9CCA12519CE16C142EDCCDBE8DE1BA20E63352D162931F14C93646F3878744` |
| 보고서_개요.csv | GA4 Overview for guitarsetuplab, November 10–December 7 | `6B9703A68E74076F3AD2E72FB45ABA66A5311F6721E49C984CB6B0138039AC78` |

The CSV metadata, not the ZIP suffix, identifies the Coverage issue. The unsuffixed file is Crawled this week, the reverse of November 30.

## Search performance

| Window | Impressions | Clicks | CTR |
| --- | ---: | ---: | ---: |
| September 6–December 5, current rolling export | 446 | 5 | 1.12% |
| August 29–November 28, prior rolling export | 348 | 3 | 0.86% |
| November 29–December 5, latest seven days | 132 | 3 | 2.27% |
| November 22–28, adjacent prior seven days | 99 | 0 | 0% |
| November 8–December 5, latest 28 days | 291 | 4 | 1.37% |
| October 11–November 7, adjacent prior 28 days | 113 | 1 | 0.88% |

- Property totals from Performance `차트.csv`, not from summing page or query rows. Seven-day impressions +33.3%, 28-day impressions +157.5%. All three new-week clicks in the daily chart fall on November 29 (one) and November 30 (two). The small counts and no query × page × day join cannot identify which clicked page matches those days or establish a lift from the November 30 guide deployment. Rolling windows are 91 versus 92 days, not equal-length.
- `검색어 수.csv`: 29 visible rows, 65 impressions, zero clicks; previous 28/59/0. Leading terms: `neck relief` 11 (position 67.36), `string tension formula` 10 (75.7), `neck relief guide` 6 (49.5), `instrument configuration` 5 (79.4), `parallel coil` 4 (41.75). Neck-relief phrase family 15→25 visible impressions, including the new two-impression `bass guitar neck relief measurement` row; `humbucker series vs parallel` appeared at one impression/position 9. One row is not durable keyword validation.
- `페이지.csv`: 66 URLs, 543 impressions, five clicks (prior 61/442/3). Historical HTTP 9/0 versus 13/0. Country/device property totals reconcile to 446/5: desktop 196/3, mobile 247/2, tablet 3/0.

| Page | Prior → current impressions | Current clicks / average position |
| --- | ---: | ---: |
| Diagnostics hub (HTTPS) | 13 → 23 | 2 / 15.83 |
| Series vs Parallel vs Coil Split comparison | 27 → 35 | 1 / 27.91 |
| Geometry Measurement Reference | 9 → 7 | 1 / 6.86 |
| Pickup Height Setup Planner | not tabulated in prior review → 4 | 1 / 18.75 |
| How to Measure Neck Relief | 33 → 73 | 0 / 54.34 |
| Fret Buzz Diagnostic | 29 → 27 | 0 / 12.67 |
| Multimeter Guitar Electronics guide | 14 → 27 | 0 / 46.70 |
| Pot Values | 17 → 21 | 0 / 14.86 |

## Coverage and GA4

- Coverage through **December 4**, seven days after November 27. Discovered stays **18**, Crawled stays **3**. The exact 21 identities and crawl date fields still match the [November 23 URL ledger](weekly-growth-review-2026-11-23.md#exact-coverage-url-ledger), and both charts are flat over the newest seven dates. Neither a complete indexed count nor an authenticated URL Inspection verdict was supplied. The latest Recording/Multimeter cohorts still have six of 15 in Discovered; the 1970 dates are placeholders, not crawl events.
- GA4 Overview: **112 active, 110 new, 2.13s average engagement, 367 events** (previous 122/120/9.84s/421, 20 overlapping days). First-user Direct 107 vs 119, Google organic **5 vs 2**. Session Direct 106 vs 122, Google organic **5 vs 2**. No meaningful referral row was shown and the prior ChatGPT row was not present. This does not identify unique referred visits below the export grain.
- The upgraded guide and its Helper were each 1 view/1 user in the overview; Selector 1/1. Buzz 16/4, home 13/13 and Maintenance 3/2. Known QA overlap, short engagement and city clusters (Singapore 15, San Jose 9, Ashburn 6) are not proof of the origin or intent of individual sessions. No joined attribution. Current browser QA suppresses analytics and follows the export cutoff.

## Technical health and selected fix

- Before deploy, current repo and **31** public paths (including all Coverage paths, recent changes, and related Tools) matched after normalizing newlines. Normal and Googlebot Smartphone user-agent requests both returned HTTP 200 with matching bodies, exact HTTPS apex canonical, no HTML or header noindex, and sitemap membership. Robots and sitemap both 200, 101 URLs; three shared assets matched. HTTP apex, HTTP www and HTTPS www for three historical URLs (Diagnostics, Neck Relief guide, Tuning Stability) were nine direct 301s to the exact HTTPS apex URLs. These are request-level checks, not indexing verdicts.
- **Reproduced in production at 1440 and 390:** the Selector only read conductor count and switch. Changing construction, desired output, desired clarity, hum priority, level-drop tolerance or current wiring independently produced an identical result. A four-conductor push-pull stated “three modes available”; SPDT still listed parallel as an option alongside a hardware warning. The comparison article did not cause the defect; the selected change is the Tool's decision logic.
- The Tool now uses all eight inputs, defaults undocumented hardware to Unknown, and labels each mode as reference, candidate, verify, blocked or excluded. A two-position DPDT offers one alternate mode, SPDT cannot switch conventional two-coil series/parallel, a documented three-conductor junction can make full split a verification candidate, and an on-on-on switch requires its actual center-contact map. A full split is excluded if hum cancellation is required. A comparison is never an assertion about the installed wiring, an authorization, a soldering pinout or a dB prediction.
- Sources: [Seymour Duncan four-conductor wiring](https://www.seymourduncan.com/blog/latest-updates/guitar-wiring-explored-humbucker-internals), [two-position DPDT switching](https://www.seymourduncan.com/blog/tips-and-tricks/guitar-wiring-explored-switches-part-2), [center-contact variants](https://www.seymourduncan.com/blog/latest-updates/on-on-on-switch), and [Fralin three-/four-conductor split guidance](https://www.fralinpickups.com/2018/01/02/coil-splitting-work/). The Tool uses conservative functional checks, not manufacturer wire-color assignments.

## Other opportunities and expansion

Scores are editorial priorities (impact 35, evidence 30, efficiency 20, low risk 15), not measured ROI.

| Candidate | Evidence / opportunity | Score | Decision |
| --- | --- | ---: | --- |
| Series/parallel comparison | 27→35 / first click / position 27.91. Existing article has a usable tradeoff table; its linked Selector's concrete defect took priority. | 25+24+17+13 = **79** | Leave article unchanged |
| Neck Relief guide | 33→73, zero clicks, more visible related queries but position 54.34. Recently upgraded; watch before another edit. | 24+22+15+13 = **74** | Observe |
| Pickup Height Planner | Four impressions/one click. Possible follow-up: compare pickup-type input handling with its output contract. Source observation only; no new browser finding recorded here. | 22+15+15+12 = **64** | Separate future verification, no change |

Expansion considered but not opened after the verified current-use defect. Reviewed the prior implemented and held set: setup/diagnostics, measurement, geometry, electronics, shop/inspection, pickup/control fit, recording, meter, inherited retrofit/refret/nut/structural/material/finish/transport/power/wireless and earlier exploratory topics; November 16 last broad pass 40/12/5 (NAM/DAW/sampler/network audio/CNC, no all-gate winner). No claim of a new discovery round or market-wide no-go.

## Change, QA and deployment

- New pure `scripts/assets/humbucker-modes.js` and generated asset copies, one app.js route plus scoped print gate, build copy registration and scope-limited field defaults, targeted content profile, one Tool HTML in both output copies, and `scripts/humbucker-modes-test.mjs` in the test chain. No other HTML, URL, title/H1/canonical, CSS, sitemap, analytics, contact, homepage/footer/badge or external account settings changed.
- Full build and static checks passed: 102 HTML/59 Tools, links, orphans, module integrity, titles/metadata/canonical, sitemap, structured data, JS syntax. Content audit: 102 Sufficient; Thin, duplicate-risk, incomplete zero. `git diff --check` passed. 423 assertions across geometry 65, pickup fit 15, control fit 33, recording 44, electrical 30, Maintenance 50, Buzz 65, Neck Relief 54, and Humbucker Modes 67.
- Local Chrome **1440/1280/1024/900/768/600/480/390**: six individually varied inputs affect results; switch and conductor states, exact clipboard, Reset/refill, menu and print event passed. Initial/reset/invalid results excluded from print; a valid comparison prints with inputs, current result and its URL. No console errors, overlap, clipping or horizontal overflow. Unchanged comparison and Neck Relief controls passed at 390. Before/local screenshots and JSON in ignored `tests/output/weekly-20261208/`.
- Functional implementation `654c54261883db9abd68431ac45e724e97c95cf2` pushed and directly remote-confirmed. Exact-SHA [Quality](https://github.com/canghun13/guitarsetuplab/actions/runs/47963478845) and [Pages](https://github.com/canghun13/guitarsetuplab/actions/runs/47963477609) succeeded.
- After deployment, all 31 normal/bot path pairs, nine redirects, robots/sitemap and four assets (including the new module) matched. Chrome at 1440/390 independently confirmed six changed inputs, mode boundaries, Run, Copy, Reset/refill, valid-only Print, console/layout, and both unchanged controls. Production screenshots and results are stored with the before/local evidence.
- Final documentation commit contains only this report and handover. Use `git log -1 -- research/weekly-growth-review-2026-12-08.md` for the documentation closeout SHA.

## Next state

1. Check whether equal-length search gains persist and whether the updated guide begins earning clicks; do not infer which query drove one page or that the change caused the movement.
2. Check exact Coverage/Inspection evidence if it becomes available before pursuing indexing changes.
3. Verify the Pickup Height Planner contract on its own merits or resume broad discovery only when higher-priority work is clear.
