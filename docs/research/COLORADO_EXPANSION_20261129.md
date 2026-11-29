# Colorado expansion — official-source candidate batch (2026-11-29)

**Status: RESEARCH CANDIDATES / HOLD FOR AUDIT. No release authorization implied by this document.**

## Baseline
- `output/colorado-batch-evaluation.json` (2026-11-27) contains **54 Colorado records**, 53 READY and Cañon City LIMITED.
- Most proposed Colorado cities were researched in older batches but held back for lacking solar-specific evidence, unavailable official fee tables, unresolved electric utility identity, or website access refusals.
- This draft adds **two candidate JSON locality records**, not published pages:
  - `co-larimer-loveland-municipal` — 12/15 structured fields supported or explicitly null; 8 official primary URLs.
  - `co-boulder-louisville-xcel` — 12/15 structured fields supported or explicitly null; 8 official primary URLs.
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

## Next-city opportunity ledger (do not auto-publish)
| City | Official evidence found now | Gate missing | Priority |
|---|---|---|---|
| Castle Rock | https://www.crgov.com/1887/Building ; https://www.crgov.com/3458/Homeowners-Building-Permits ; https://www.crgov.com/2982/Fee-Schedule | Project-specific solar documents, reliable electric service/interconnection by address, solar-only fee | High |
| Greeley | https://greeleyco.gov/planning-and-zoning/Planning-Applications-and-Permits ; https://greeleyco.gov/fire/fire-prevention-bureau/permits | These links cover general land use/fire procedures, not verified residential rooftop-PV permit package or fee | High |
| Pueblo | https://www.pueblo.us/DocumentCenter/View/39422/Building-Permit-Flow-chart-Residential-3-Days-12-24-25-SOCOBD | City/SOCOBD flow found; residential PV-specific utility identity and checklist still missing | High |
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
