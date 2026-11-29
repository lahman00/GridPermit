# Colorado expansion — official-source candidate batch (2026-11-29)

**Status: RESEARCH CANDIDATES / HOLD FOR AUDIT. No release authorization implied by this document.**

## Baseline
- `output/colorado-batch-evaluation.json` (2026-11-27) contains **54 Colorado records**, 53 READY and Cañon City LIMITED.
- Most proposed Colorado cities were researched in older batches but held back for lacking solar-specific evidence, unavailable official fee tables, unresolved electric utility identity, or website access refusals.
- This draft stages **three research-only JSON candidate files under `docs/research/colorado-candidates-20261129/`**, not active locality records and not published pages:
  - `co-larimer-loveland-municipal` — 12/15 populated fields, 8 cited official primary sources after removing an inaccessible reference.
  - `co-boulder-louisville-xcel` — 12/15 populated fields, 8 cited official primary sources.
  - `co-pueblo-pueblo-black-hills` — 12/15 populated fields, 9 cited official primary sources; the unavailable visual PDF checklist and old fee comparison remain research leads only. **City-only, not Pueblo County.**
- The files were moved out of `data/localities/` after CI correctly failed: the distribution-suppression inventory counted all three as active with no recorded readiness evaluation. The active dataset and its hardcoded contractual tests were **not** modified.
- They have *not* completed the project's required raw capture/quote trace, independent claim audit, record validator, readiness evaluator, generator and release preservation gates.

## What is actually documented
### Loveland — strongest new candidate
1. Loveland Utilities describes the mandatory DER interconnection application **before** the DER/Solar building permit, a Notice to Proceed, detailed solar plan package and post-inspection PTO: https://www.lovelandwaterandpower.org/about-us/power/renewable-energy/rooftop-solar-contractors
2. Official Residential Forms contain a SOLAR packet: https://www.lovgov.org/services/development-services/building-division/forms-and-applications/residential-forms
3. City Building Division and its inspection route: https://www.lovgov.org/services/development-services/building-division ; https://www.lovgov.org/services/development-services/building-division/inspections
4. Larimer County expressly lists Loveland as fully inside Larimer County: https://www.larimer.gov/about-larimer-county
5. Loveland municipal code allows some cooperative electric service at annexed parcels: https://www.lovelandwaterandpower.org/home/showpublisheddocument/69/636342463226630000 ; **do not assert the city electric utility serves each address.**
6. City Utilities' supply source (Platte River Power Authority) described at https://www.lovelandwaterandpower.org/Home/Components/News/News/8306/3495 .
7. **Known gap:** the official checklist requires a plan review deposit but no single project-specific solar permit fee is verified; a general City estimate of 20–30 working days per review is not a solar deadline. Older 2023 PV checklist describes a preliminary site-walk flow that differs from current Utilities online ordering. The candidate deliberately cites the current web process and describes the mismatch instead of silently merging them.

### Louisville — second new candidate
1. City lists "Solar PV System" as requiring permit: https://www.louisvilleco.gov/departments/building-safety/get-a-building-permit/understanding-permit-requirements/
2. City permit application steps, CSS portal and **solar review time 2–3 weeks**: https://www.louisvilleco.gov/departments/building-safety/get-a-building-permit/
3. City Building Safety licensing and authority: https://www.louisvilleco.gov/departments/building-safety/
4. City inspections via CSS: https://www.louisvilleco.gov/departments/building-safety/get-a-building-permit/inspections/
5. City names Xcel Energy as Louisville's energy provider: https://www.louisvilleco.gov/departments/disaster-preparedness/learn-about-disaster-preparedness/power-outages/
6. Xcel's Colorado net energy metering and approval process: https://co.my.xcelenergy.com/s/renewable/net-metering
7. Boulder County lists Louisville municipality and clarifies that the *city* handles municipal building regulations: https://bouldercounty.gov/property-and-land/land-use/building/municipal-contacts/
8. City permit fees are valuation-based; no project-independent solar fee is stated. Do not interpret the $75,000 example as a PV fee: https://www.louisvilleco.gov/departments/building-safety/get-a-building-permit/understanding-permit-requirements/building-permit-fees/
9. **Known gap:** City's general forms page does not identify a complete mandatory solar-specific engineering plan set. Only the general application and conditional plans are recorded.

### Pueblo — third new candidate, jurisdiction boundary is critical
1. Southern Colorado Building Department (SoCoBD) handles building permit routing in the **incorporated City of Pueblo**. Its solar permit page requires City residential solar routing and reviewed plans before permit issue: https://socobd.com/permits.php .
2. The Pueblo Regional Building Department's City solar routing explicitly names Black Hills Energy for City rooftop projects and City Planning for ground-mounted installations: https://www.prbd.com/solarrouting.php .
3. The City confirms the issuing office and its contact route: https://www.pueblo.us/463/Building-Permits .
4. Black Hills Energy's Colorado program provides its own interconnection and approval process, distinct from the City building permit: https://www.blackhillsenergy.com/services/electric-services/solar-program/colorado-solar-program and https://blackhillsenergy.com/services/electric-services/compliance .
5. Current solar fees remain **unresolved**: SoCoBD's plan-review page quotes a residential rooftop fee of $319.00 plus $31.90 plan review, while the legacy PRBD fee calculator lists $319.73 for New Solar Install; the agency announced an August 2026 fee update. No unqualified dollar fee is published in the candidate. https://www.socobd.com/plan-review.php and https://prbd.com/feecalc.php .
6. **Do not mix the City and county systems.** Pueblo County launched a separate Building Division for unincorporated areas on January 1, 2026; its separate solar permitting portal must not be used for City of Pueblo property: https://pueblopermits.com/ .
7. The PV basic guide is a historical PDF that may reference an older NEC edition, so current code edition and plan-specific requirements must be rechecked prior to release; no direct PDF screenshot was obtainable in this session.
8. A historical fee/timeline estimate or a known current statewide incentive is never evidence of a current City project fee or a promised review/PTO turnaround.

## Next-city opportunity ledger (do not auto-publish)
| City | Official evidence found now | Gate missing | Priority |
|---|---|---|---|
| Castle Rock | https://www.crgov.com/1887/Building ; https://www.crgov.com/3458/Homeowners-Building-Permits ; https://www.crgov.com/2982/Fee-Schedule | Project-specific solar documents, reliable electric service/interconnection by address, solar-only fee | High |
| Greeley | https://greeleyco.gov/planning-and-zoning/Planning-Applications-and-Permits ; https://greeleyco.gov/fire/fire-prevention-bureau/permits | These links cover general land use/fire procedures, not verified residential rooftop-PV permit package or fee | High |
| Pueblo | A new candidate was drafted from SoCoBD solar routing, City jurisdiction and Black Hills interconnection pages | **Partial research only:** city permit fee conflict, historical PDF code edition and post-2026 county split still require independent audit | Candidate |
| Golden | https://b2b.cityofgolden.gov/licenses-permits | Generic contractor permit index only; current solar documentation/fees missing | High |
| Northglenn | https://municode.northglenn.org/ch10/content_10-18.html ; https://municode.northglenn.org/ch10/content_10-5.html | Contractor/homeowner licensing and fire exceptions found; City PV application, fee and utility unclear | Medium |
| Windsor | https://register.windsorgov.com/353/License-Permits | General town permits only; current solar-specific requirements/fees missing | Medium |
| Avon | NOT CHECKED in this run | Earlier batch reports missing solar document list | Medium |
| Breckenridge | NOT CHECKED in this run | Earlier batch reports missing solar requirements | Medium |
| Carbondale | NOT CHECKED in this run | Earlier batch reports missing solar requirements | Medium |
| Craig | NOT CHECKED in this run | Earlier batch reports missing solar fee | Medium |
| Delta | NOT CHECKED in this run | Earlier batch reports inaccessible fee schedule | Medium |
| Gunnison | NOT CHECKED in this run | Earlier batch reports inaccessible City documents | Medium |
| Sterling | NOT CHECKED in this run | Earlier batch reports blocked / unreadable source pages | Medium |
| Rifle | NOT CHECKED in this run | Earlier batch reports missing solar document list | Medium |
| Steamboat Springs | NOT CHECKED in this run | Earlier draft failed minimum 12/15 due to unsupported generation supplier; do not guess | Medium |
| Timnath | NOT CHECKED in this run | Earlier batch reports Town sites refusing automated access | Medium |
| Estes Park | NOT CHECKED in this run | Independently verify municipal utility, AHJ and 2026 permit requirements before candidate | Later |
| Fountain | NOT CHECKED in this run | Independently verify municipal utility, AHJ and solar interconnection before candidate | Later |
| Montrose | NOT CHECKED in this run | Independently verify service territory and AHJ | Later |
| Trinidad | NOT CHECKED in this run | Independently verify utility and permit authority | Later |

*NOT CHECKED is not a finding of unavailability or eligibility. Previously investigated failures remain project history, not fresh verification.*

## Required gate before any merge, generated guide or release
1. Use `gridpermit-project-manager` and all project release instructions; do not touch existing dirty worktree.
2. Capture original official source page bytes on authorized device, store SHA-256 and screenshot/PDF when sites are blocked. No bypasses.
3. Sentence-to-source evidence trace and independent audit of every substantive claim. Resolve contradictions without unsupported inference.
4. Run `validate-record`, evaluate 80% completeness + 85 score and 0 errors, generate wrappers only for READY. Keep others in research.
5. New guides must be excluded from ALL earlier published guides' related lists while `MEASUREMENT_WINDOW_CLOSES = 2026-12-16`. Update `src/lib/measurement-window-guides.ts` and tests as needed; do not overwrite the established cohort.
6. Confirm the main canonical deployment is **Vercel gridpermit-migration** (current AGENTS.md); Netlify is rollback, not primary production. Check live `/gridpermit-release.json`, `/telemetry/health`, CI, Guardian and source commit.
7. Maintain the approved 86-route money-path manifest, no new partner routes/lead generation, and no auto-publish until verified.

**Status recap:** source research and structured candidates prepared; no QA receipts, no generated pages, no actual publishing.

## 2026-11-29 source corrections in this branch
- Loveland: replaced an inaccessible municipal code citation with current official city/utility pages; removed the unsupported claim that specific annexed parcels still have cooperative retail electric service. City Utilities officially identifies Platte River Power Authority as wholesale supplier; the account's actual utility still needs confirmation.
- Louisville: added the official City solar permit requirement table, verified Building Safety's contact from the City page, and removed an unverified Xcel program email. The 2–3 week solar review figure is an *estimate*, not a guaranteed business-day/PTO duration.
- Pueblo: added a city-only candidate with 2026 City versus Pueblo County jurisdiction separation and explicit conflicting PV fee evidence; no fee value or PTO duration asserted.
- All three remain **research-only**. The Mac was offline during this work; official raw capture hashes, fresh evaluator, independent reviewer, full CI and actual production release verification still required.

## CI diagnostics and safe containment (2026-11-29)
- First PR head failed 4 unit tests: 3 distribution-suppression inventory assertions because three unevaluated candidates had been placed directly in `data/localities/`, and 1 orphaned Louisville fee-source entry. No tests or protections were relaxed.
- Resolution: staged the three JSON files in `docs/research/colorado-candidates-20261129/`; removed their active `data/localities/` copies and unused source entries. Active recorded evaluation remains 478 localities with established suppression semantics until a proper READY promotion.
- Actual promotion requires reintroducing each candidate into `data/localities/` **together with** an authenticated official-source review, validation report, updated evaluation and generated page under approved gates. A draft research file must never count as publication.

## 2026-11-29 direct official-source recheck
- Loveland's checklist says **'Stamped Electrical One-Line Diagram'**. The candidate was corrected to restore this exact requirement; the original simplified wording was insufficient. The City also notes 2024 ICC amendments effective July 1, 2026, while the utility checklist cites NEC 2023. Verify which adopted code applies to any particular project before publishing the code edition.
- Louisville's municipal permit-requirements table explicitly says **Solar PV System = Yes**; inspections are requested through CSS and approved plans must be on site. Its 2–3 week solar plan review is a non-guaranteed city estimate, not a service-level promise or PTO time.
- Pueblo's SOCOBD current HTML site confirms routing and plan review, but the historical Solar PV Basic Guide PDF could not be rendered to screenshots through the source browser (cache miss). Detailed plan-set descriptions derived solely from that PDF were removed from the staged JSON, leaving only directly accessible current HTML evidence. The current SOCOBD fee page and legacy PRBD calculator conflict on flat solar amounts, so the city fee remains null.
- The three JSON candidates remain under `docs/research`, **not** `data/localities`. Their presence must not change public route counts, state index, commercial manifest or locked measurement cohorts.
- A fresh raw capture/hash pipeline and a separate qualified independent content audit **remain outstanding**. No source-backed research should be mislabeled READY before these checks.
