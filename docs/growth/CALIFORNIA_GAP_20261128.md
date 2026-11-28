# California gap batch (2026-11-28)

Goal: add audited guides for California cities on the CEC permitting-status list that had no published guide (185 cities). Same evidence standard as the Colorado batches: official sources only, raw captures on the owner's computer (two rounds, links harvested from round-1 pages), OCR for scanned PDFs checked against page images, machine-checked quotes, sentence trace with 0 blocking entries, independent audit that fails any derived value, capture attestations with SHA-256 re-checked.

## What limits California yield
- The PG&E, SCE and SDG&E websites refuse access from the capture location (HTTP 403 / Akamai "Access Denied"; SCE also an Imperva bot challenge). They are not worked around. Utility program facts come instead from statewide CPUC and SGIP Program Administrator pages (`cpuc.ca.gov`, `selfgenca.com`), cited with wording tied to the reader's utility.
- Which utility serves a city must come from that city's own official page; many small cities publish none.
- Capture tool fix (2026-11-28): later capture rounds no longer re-request sources that already failed twice.

## Wave 1: Claremont and Bell Gardens
| Guide | Record | Fields after audit |
|---|---|---|
| `/california/claremont/solar-permit-guide/` | `ca-los-angeles-claremont-sce` | 13 of 15 |
| `/california/bell-gardens/solar-permit-guide/` | `ca-los-angeles-bell-gardens-sce` | 12 of 15 |

- Audit: Claremont 95 pass / 22 edits / 3 fails; Bell Gardens 116 pass / 6 edits / 7 fails (failed sentences removed). SGIP uses the site's 2026 summary label, with description, eligibility and notes rewritten to what the 2026 SGIP Handbook and the Program Metrics page (captured 2026-11-28) say; the per-kWh restatement is null.
- Both ids are in `NEW_GUIDES_DURING_MEASUREMENT` and the batch 5 set, so no existing guide's related list changes.
- Build diff against live 11c6091: added only the two guides and their Permit Path records; changed only the California index, the California data and timeline pages (two new rows), the guide directory, `/permits/`, Permit Path, search, the sitemap and the release file. 86-route manifest byte-identical; release-preservation output identical.
- Statewide partner coverage tests now count 336 California cities (334 + 2).
- Held after audit: Isleton (fee file is a 2020 "Proposed" schedule), Hidden Hills (only a 2015 solar fee bulletin). DO NOT BUILD reasons for every other city are in `01-Command-Center/research/california-gap-20261128/cities/<city>/EVIDENCE_GATE.md`.

## Wave 2: Signal Hill, Needles, Rolling Hills Estates, Willows, Yucca Valley, Loomis
| Guide | Record | Fields after audit |
|---|---|---|
| `/california/signal-hill/solar-permit-guide/` | `ca-los-angeles-signal-hill-sce` | 12 |
| `/california/needles/solar-permit-guide/` | `ca-san-bernardino-needles-npua` | 12 |
| `/california/rolling-hills-estates/solar-permit-guide/` | `ca-los-angeles-rolling-hills-estates-sce` | 13 |
| `/california/willows/solar-permit-guide/` | `ca-glenn-willows-pge` | 12 |
| `/california/yucca-valley/solar-permit-guide/` | `ca-san-bernardino-yucca-valley-multi` | 12 |
| `/california/loomis/solar-permit-guide/` | `ca-placer-loomis-multi` | 12 |

- Audit: Signal Hill 126/6/1, Needles 112/4/0, Rolling Hills Estates 108/6/1, Willows 73/2/1, Yucca Valley 106/5/1 (utility re-audited on the Town's Utilities page), Loomis 159/3/0 after re-audit of fees rebuilt from the Town's schedule effective July 1, 2026. Failed sentences removed, edits applied.
- Needles: the City-run Needles Public Utility Authority; no CPUC Rule 21 statement is made for it. Signal Hill and Rolling Hills Estates state both sides of conflicting City pages (fees, inspection days, rebate amounts). Yucca Valley and Signal Hill say their fee sheets are undated.
- Test exceptions: Rolling Hills Estates, Yucca Valley and Loomis offer SolarAPP+ or Symbium on their own pages.
- Build diff against live 852260b: added only the six guides and their Permit Path records; changed only the same aggregate pages as wave 1. 86-route manifest byte-identical; release-preservation output identical.
- Held after audit: Pacifica, Weed (no City page names the utility), Lathrop (fee only in a 2023 bulletin), Ukiah (undated fee sheet), Isleton, Hidden Hills.

## Wave 3: Piedmont
- `/california/piedmont/solar-permit-guide/`, record `ca-alameda-piedmont-multi`, 12 of 15 after audit (97 pass / 14 edits / 1 fail, then a re-audit of 25 changed or new entries, all pass).
- Fee: $559 residential solar (flat) in the schedule effective January 1, 2026, whose column is headed "Proposed Fee"; the City's news post of December 1, 2025 says the fee updates "were adopted by City Council in September". The page states both.
- Utility: the City's Utilities page lists Ava Community Energy and PG&E; the guide asks the reader to check the electric bill.
- Build diff against live d0a5027: added only the guide and its Permit Path record; same aggregate pages changed as before. 86-route manifest byte-identical; release-preservation output identical.

## Wave 4: Pacifica, Weed, Canyon Lake (2026-11-29)
| Guide | Record | Fields after audit |
|---|---|---|
| `/california/pacifica/solar-permit-guide/` | `ca-san-mateo-pacifica-multi` | 12 |
| `/california/weed/solar-permit-guide/` | `ca-siskiyou-weed-multi` | 12 |
| `/california/canyon-lake/solar-permit-guide/` | `ca-riverside-canyon-lake-multi` | 12 |

- All three were first held in audit and re-audited after targeted captures: Pacifica's City Services page lists PG&E for electricity; Weed's City-hosted General Plan Background Report (prepared by a Cal Poly planning studio, January 2016) names Pacific Power, and the City's About Us page names Siskiyou County; Canyon Lake's FY 2026-2027 Citywide Fee Schedule ($478.00 residential PV) replaced the FY 2025-26 fee, and its id moved to `-multi`.
- Build diff against live 6c0c783: added only the three guides and their Permit Path records; same aggregate pages changed as before. 86-route manifest byte-identical; release-preservation output identical.
