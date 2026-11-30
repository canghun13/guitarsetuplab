# Weekly Growth Review — 2026-11-30

**Decision: EXISTING-UPGRADE GO — How to Measure Neck Relief.** One existing [guide](https://guitarsetuplab.com/guides/measure-neck-relief.html) improved. **New public pages, Tools and clusters: 0. Existing Tools changed: 0.** The goal was to help readers take a comparable measurement and select the next check, not to prescribe a target or adjustment.

## Repository and sources

- Repository: https://github.com/canghun13/guitarsetuplab, `main`. Start local HEAD, cached `origin/main`, and directly advertised GitHub main: `87d82e2079392965ac747e7ba0e927d80800d785`. Working tree clean. Remote verified before fetch; fetch succeeded; 0 ahead / 0 behind, so no pull. No existing work discarded.
- Current inventory: **102 HTML / 59 Tools / 10 hubs / 14 guides / 10 references / 4 comparisons / 5 basic pages / 101 sitemap URLs**. Latest implemented cluster remains Multimeter Diagnostic Bench (August 31, four Tools).
- The pasted workflow supplied instructions; the four attached reports were read-only data. No folder search, guessed file, or substitution. The committed [November 23 review](weekly-growth-review-2026-11-23.md) and relevant November 16, indexability, and host-normalization history were used only as baseline and decision context.

| Current attachment | Internal data range and contents | Original SHA-256 |
| --- | --- | --- |
| guitarsetuplab.com-Performance-on-Search-2026-11-30.zip | Seven CSVs, Web, August 29–November 28 (92 days) | `B871E2DBF7CDC79C30719978F0CF2706B78832251089ECF1D563A1CBF61B6306` |
| guitarsetuplab.com-Coverage-Drilldown-2026-11-30.zip | Discovered — currently not indexed, September 4–November 27 (85 dates) | `EABE13B484765E0546833470126AE49ECD5C42B185BFCDCF2F5FF50E05956C37` |
| guitarsetuplab.com-Coverage-Drilldown-2026-11-30 (1).zip | Crawled — currently not indexed, same chart range | `6FCF9E79F5962ED4FF9BBDFC5EA74D3AF9E2C3B27535A769418D11AC38ADCFE5` |
| 보고서_개요 (2).csv | GA4 Overview for guitarsetuplab, November 2–29 | `F5BA1F19F6B67B554F1B2E101525D0CFE32DC9DDC9ED9C2D5A766C7EBCD3376D` |

The two Coverage ZIPs were assigned by `메타데이터.csv`, not by their suffixes. Their ZIP filename order is the reverse of November 23. No current attachment was inaccessible.

## Search performance

| Window | Impressions | Clicks | CTR |
| --- | ---: | ---: | ---: |
| August 29–November 28, current rolling report | 348 | 3 | 0.86% |
| August 21–November 20, prior rolling report | 291 | 3 | 1.03% |
| November 22–28, latest 7 days | 99 | 0 | 0% |
| November 15–21, adjacent prior 7 days | 17 | 0 | 0% |
| November 1–28, latest 28 days | 211 | 1 | 0.47% |
| October 4–31, adjacent prior 28 days | 71 | 1 | 1.41% |

- Property totals come from Performance `차트.csv`; 88 of 99 latest-week impressions arrived November 26–28. The previous export's latest week (November 14–20) was 19/0, not the adjacent 17/0 above. The rolling total grew by 57 impressions and the equal-length 28-day comparison grew by 140; neither comparison gained a click. The latest end date is eight days later than the previous report end date. The intervals overlap; the report does not establish a durable CTR or intake trend.
- `검색어 수.csv`: 28 visible rows/59 impressions/zero clicks versus 24/53/zero. Top rows: `string tension formula` 11 / position 73.55, `neck relief` 9 / 67.33, `instrument configuration` 5 / 79.4, `parallel coil` 4 / 41.75, `buzz diagnostic` 3 / 7.67. Exact/modified/refinement queries containing “neck relief” total **15 visible impressions**, previously nine. Newly visible one-impression variants include `measure neck relief`, `neck relief gauge` and `neck relief guide`. The pickup-cavity natural-language query recorded one impression at position 1, not evidence of a validated new topic. No query × page × day join.
- `페이지.csv`: 61 URLs/442 impressions/three clicks versus 56/395/three. These are page-grain counts, not the property totals. Historical HTTP rows contributed 13 impressions/zero clicks versus 18/zero. Devices and countries reconcile to 348/3: desktop 205/2, mobile 140/1, tablet 3/0.

| Representative page | Prior → current impressions | Current clicks / average position |
| --- | ---: | ---: |
| Geometry Measurement Reference | 11 → 9 | 2 / 8.44 |
| HTTPS Diagnostics hub | 10 → 13 | 1 / 13.00 |
| How to Measure Neck Relief | 17 → 33 | 0 / 46.67 |
| String Tension Formula | 57 → 33 | 0 / 63.15 |
| Fret Buzz Diagnostic | 26 → 29 | 0 / 15.48 |
| Series vs Parallel vs Coil Split | 22 → 27 | 0 / 29.59 |
| Measurement Points | 17 → 18 | 0 / 14.61 |
| Pot Values | 10 → 17 | 0 / 13.18 |
| Multimeter Guitar Electronics guide | 4 → 14 | 0 / 36.57 |

## Coverage and GA4

- Coverage through **November 27**, eleven days later than November 16. The exact identity set is unchanged: **18 Discovered and three Crawled**. Both export charts are flat for the newly covered dates. The [previous 21-URL ledger](weekly-growth-review-2026-11-23.md#exact-coverage-url-ledger) remains current, with the same issue metadata and crawl date fields. The 18 dates of 1970-01-01 remain placeholders. No authenticated URL Inspection result or overall indexed count was supplied. Continued exclusion for DI Input Loading, Pedal Insert Headroom and all four Meter Tools (6/15 items from those clusters) is not proof of a new site fault. Neck Relief Helper remains absent from both lists, not confirmed indexed.
- GA4 `보고서 개요`: **122 active / 120 new / 9.84s average engagement / 421 events** vs **116 / 114 / 10.05s / 404**. Overlap: 21 days. First-user sources Direct 119, Google organic **2**, ChatGPT 1 (prior 113/2/1). Sessions Direct 122, Google organic **2**, ChatGPT 1 (prior 116/2/1). Growth is in Direct, with no organic or AI-assistant increase and no source/landing/engagement join.
- Page rows: Fret Buzz 17 views/3 active, Maintenance 10/3, home 16/16, Neck Relief Helper 1/1. Ashburn 21, San Jose 10, Singapore 8. These aggregates cannot classify individual visits as QA or prove tool popularity. Known earlier QA windows overlap; current browser tests suppressed analytics requests and run outside this export.

## Technical health

- Public HTTP checks before the upgrade: **32 HTTPS-apex paths**, including every path represented in both Coverage reports, recent fixes and comparison candidates. Normal and Googlebot Smartphone user-agent requests returned 200, matching bodies, exact self-canonicals and no header/HTML noindex. Bodies matched deployed repository files after newline normalization; all appeared in the 101-URL sitemap. Robots/sitemap and three shared assets matched the repo. This is a request-level check, not Googlebot IP verification or URL Inspection.
- HTTP apex / HTTP www / HTTPS www directly redirected with 301s to the matching HTTPS-apex URLs on three historical paths: Diagnostics hub, Neck Relief guide, and Tuning Stability. No technical/indexability action or external setting change required.

## Existing growth and expansion decision

Scores are editorial impact (35), evidence (30), efficiency (20), low risk (15); not measured ROI. The Neck Relief guide's position is still weak, so the change is a usability improvement with search evidence, not a forecast of rankings or clicks.

| Candidate | Evidence and opportunity | Score | Decision |
| --- | --- | ---: | --- |
| How to Measure Neck Relief | 15 → 17 → 33 impressions across three rolling exports and more visible related query variants. The page named the last fret and body joint as alternatives but did not explain how to choose or judge comparability. | 28+23+17+13 = **81** | Upgrade this guide only |
| Series vs Parallel vs Coil Split | 22 → 27, position 29.59. Existing comparison already provides switching tradeoffs and a selector path. | 24+18+16+13 = **71** | Observe |
| Pot Values | 10 → 17, position 13.18. Existing options table and linked selector cover common choices; no new purchase or fit decision evidenced. | 22+19+16+13 = **70** | Observe |

Expansion was considered in triage; the discovery branch was not opened because the supported existing-page opportunity took priority. The prior exclusion set was reviewed: implemented measurement, setup/diagnostic, geometry, electronics/wiring, shop, pickup fit, control fit, recording and multimeter workflows; retain the earlier retrofit/refret/nut/structural/finishing/material/transport/power/wireless and November 16 NAM/DAW/sampler/network-audio/CNC research exclusions. The previous 40 retained families / 12 groups / five finalists remain the last broad discovery, with no all-gate winner there. This week is not a claim of a new 40-family search or a market-wide NO-GO.

## Selected change and QA

- The guide now distinguishes the held fret from where the gap is read, describes using a blade without lifting the string and recording a below-gauge reading, and contrasts nameable manufacturer methods. [Fender's Stratocaster setup](https://support.fender.com/hc/en-us/articles/42584764005019-How-do-I-set-up-my-Stratocaster-guitar-properly), [Taylor's assessment procedure](https://taylorguitars.zendesk.com/hc/en-us/articles/4403711312013-Assessing-a-Taylor-Guitar-Set-Up) and [StewMac's gauge method](https://www.stewmac.com/video-and-ideas/online-resources/neck-building-and-repair-and-setup/neck-relief-gauge-instructions/) support those distinctions. No maker target or repair instruction was added.
- The example explains why 0.18 mm vs 0.23 mm from different held frets is not a measured 0.05 mm change. A matched reading routes to the existing Measurement Helper for conversion; a localized buzz routes to the existing Fret Buzz Diagnostic. These decision points extend the existing method, not a duplicate Tool.
- Generator/content sources `scripts/build.mjs` and `scripts/content-depth.mjs` and the two matching generated copies of one guide. No URL, title, H1, canonical, analytics, contact, CSS, browser JS, sitemap, robots, CNAME, home, navigation or user-managed footer/Boost/Sell changes.
- Build/static: **102 HTML / 59 Tools, zero failures** for page metadata, links, orphan detection, assets, JS/module syntax, structured data and sitemap. Content audit 102 Sufficient, Thin/duplicate-risk/incomplete zero. `git diff --check` passed; fixtures 65 geometry, 15 pickup fit, 33 control fit, 44 recording, 30 electrical, 50 Maintenance, 65 Fret Buzz, 54 Neck Relief (356 total).
- Real Chrome before screenshots 1440/390. Local guide after: **1440/1280/1024/900/768/600/480/390**, screenshot/bounding-box/mobile Menu/layout/console checks, no header overlap or offscreen controls. Started the linked Helper from the guide at 1440/390, entered `0.0079 in`, verified 0.201 mm, exact Copy, Reset/refill, successful print event and valid-result-only print media. Fret Buzz link and Run verified at 390. The guide is static and has no Run/Copy/Reset control of its own.
- Implementation: `6d379b412dfed43ebae65f49f24467a4e1dc2acb`, pushed and directly confirmed. Exact-SHA [Quality](https://github.com/canghun13/guitarsetuplab/actions/runs/46362514009) and [Pages](https://github.com/canghun13/guitarsetuplab/actions/runs/46362513460) succeeded.
- Production after Pages: all 32 HTTP path pairs, nine redirects, robots/sitemap and three shared assets passed again. Chrome at **1440/390** verified canonical/HTTP 200, current guide content and the Helper's Run/Copy/Reset/refill/print-media flow. Fret Buzz link/Run passed at 390; console errors, overlap and horizontal overflow were zero. Screenshots and test results (before/local/production) retained in ignored `tests/output/weekly-20261130/`.
- The closeout commit contains this record and handover only; use `git log -1 -- research/weekly-growth-review-2026-11-30.md` for its SHA.

## Next state

1. Recheck equal-length GSC windows after the late-November concentration and watch the guide and related query family without attributing queries to individual pages.
2. If available, request exact URL Inspection findings for the retained exclusions; compare with the unchanged Coverage ledger.
3. Review source/landing engagement if it becomes available, and reconsider genuinely new expansion only after checking higher priorities and the existing exclusions.
