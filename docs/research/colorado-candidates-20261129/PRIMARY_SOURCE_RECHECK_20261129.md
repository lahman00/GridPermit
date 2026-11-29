# Colorado candidate primary-source recheck — 2026-11-29

**Status: source review of selected claims, NOT an independent publication audit or certified government record.** This file complements `COLORADO_EXPANSION_20261129.md` and the three JSON draft files. It documents actual accessible primary-source sections; other candidate statements and PDF-only requirements still need the complete project QA. No data in this folder is part of the site's active `data/localities` records.

## Method and limitations
- Searched and inspected public official municipal, utility and Colorado state agency pages on 2026-11-29. Some URLs were available only as search-index excerpts rather than directly fetchable live pages. No site CAPTCHA, bot challenge or access control was bypassed.
- Recorded the source page address, specific section where the public claim appears, whether the source was readable, counterexamples, and whether it supports a CITY claim rather than a county/utility claim.
- **NOT DONE**: byte-preserved official page captures and SHA-256, full sentence-to-source trace verified by `verify_quotes.py`, an independent reviewer verdict, project `validate-record`, READY evaluation and production build of published pages. Do not label the candidates READY or publish.
- **Blocked**: `https://web.prbd.com/pubs/permitforms/Solarguide.pdf` returned text snippets but web PDF screenshot retrieval failed (cache miss). The full solar plan-set content derived only from that PDF is deliberately NOT carried as verified mandatory-document facts in the Pueblo candidate.

## Loveland (co-larimer-loveland-municipal) — 12/15 populated standard fields
| Claim/field | Official URL and locator | Verdict | Qualification |
|---|---|---|---|
| DER interconnection must precede solar building permit; submit request and customer authorization | https://www.lovelandwaterandpower.org/about-us/power/renewable-energy/rooftop-solar-contractors — Step 1 | SOURCE-SUPPORTED | Applies where the applicant is subject to City of Loveland Utilities' interconnection process; check electric account. |
| Utility reviews completeness/technical, then issues Notice to Proceed | Same page — Steps 2–4 | SOURCE-SUPPORTED | An NTP may require multiple permits; it is not PTO. |
| Solar Residential application, electrical fast-track for service changes, site/equipment plans and a **stamped electrical one-line diagram** | Same page — Step 4; https://www.lovgov.org/services/development-services/building-division/forms-and-applications/residential-forms — Residential Application Packets > SOLAR | SOURCE-SUPPORTED | A former draft mistakenly simplified the stamped-diagram requirement. Corrected on this branch. |
| City inspections and approved drawings on-site | https://www.lovgov.org/services/development-services/building-division/inspections — inspection scheduling/drawing requirements | SOURCE-SUPPORTED | Owner scheduling via Citizen Access, contractors by phone; specific inspection type for a particular installation varies. |
| Final permission to operate after inspections and completed interconnection agreement | Loveland Utilities contractor solar page — Step 5 | SOURCE-SUPPORTED | Never present building permit issuance as grid energization permission. |
| Contractor licenses | Loveland Utilities contractor solar page — required minimum current City Class C or limited Class C and state electrical license | SOURCE-SUPPORTED | Commercial scope may require different licenses. |
| County | https://www.larimer.gov/about-larimer-county — incorporated municipalities list | SOURCE-SUPPORTED | Loveland completely in Larimer County; still check City boundary for permit AHJ. |
| Utility territory and wholesale generation | https://www.lovelandwaterandpower.org/about-us/other-resource-links — Local Utilities/Platte River Power Authority | CONDITIONAL | Loveland municipal distribution exists; site also references Poudre Valley REA and Xcel in Northern CO. No street-level utility service determination. |
| Building code edition changed in 2026 | https://www.lovgov.org/services/development-services/building-division — Adopted code changes, effective July 1, 2026 | SOURCE-SUPPORTED | Loveland Utilities' solar checklist cites 2023 NEC guidance. Confirm adopted/transition rule for each permit; do not reconcile silently. |
| Fee and review time | https://www.lovgov.org/services/development-services/building-division/permitting — general building review estimate of 20–30 **working days per round**; utilities solar page says plan review fee deposit | INCOMPLETE FOR PV | No official complete solar-specific price or verified solar-specific review days. Candidate fields stay null. |
| State property tax exemption | https://dpt.colorado.gov/renewable-energy — Residential Renewable Energy | CONDITIONAL | Limited to eligible independently owned residential systems primarily used at property and no more than 100 kW AC. Not a local cash rebate. |

## Louisville (co-boulder-louisville-xcel) — 12/15 populated standard fields
| Claim/field | Official URL and locator | Verdict | Qualification |
|---|---|---|---|
| Solar PV requires a permit | https://www.louisvilleco.gov/departments/building-safety/get-a-building-permit/understanding-permit-requirements/ — Electrical, Plumbing & Mechanical table | SOURCE-SUPPORTED | Listed as Solar PV System: permit required. |
| Apply via CSS online portal, correct type/attachments and payment | https://www.louisvilleco.gov/departments/building-safety/get-a-building-permit/ — How to apply | SOURCE-SUPPORTED | Permit type must be chosen correctly, project-specific documents required; no standalone City PV plan checklist was exposed. |
| Review estimate: solar in 2–3 weeks | Same Get a Building Permit page — How long will review take? table | SOURCE-SUPPORTED AS ESTIMATE | Not a guarantee or 14–21 business days; not total interconnection/PTO time. |
| Inspection requests through CSS, permits and approved plans must be on site | https://www.louisvilleco.gov/departments/building-safety/get-a-building-permit/inspections/ — Inspections | SOURCE-SUPPORTED | Next-business-day cutoff is 4 pm; exact solar inspections determined by permit. |
| Building Safety office and contact | https://www.louisvilleco.gov/departments/building-safety/ — Building Safety contact | SOURCE-SUPPORTED | Telephone 303-335-4584; email building@louisvilleco.gov. |
| Code adopted | Same department page — 2024 ICC and IECC effective for applications on/after Dec 6, 2025 | SOURCE-SUPPORTED | Verify amendments; do not generalize to nearby Boulder County. |
| Xcel Energy | https://www.louisvilleco.gov/departments/disaster-preparedness/learn-about-disaster-preparedness/power-outages/ — Power outages | SOURCE-SUPPORTED WITH ADDRESS CHECK | City names Xcel as its energy provider. End user must confirm account; city permit and utility interconnection separate. |
| Municipality vs county AHJ | https://bouldercounty.gov/property-and-land/land-use/building/municipal-contacts/ — City of Louisville | SOURCE-SUPPORTED | Boulder County says cities issue their own building permits. |
| Permit fees | https://www.louisvilleco.gov/departments/building-safety/get-a-building-permit/understanding-permit-requirements/building-permit-fees/ — valuation/65% plan review | INCOMPLETE FOR PV | No all-in solar fee demonstrated; do not repeat unrelated $75,000 worked example as solar cost. |
| Solar-specific battery program/generation retailer | No Louisville-specific official evidence read | UNKNOWN | Leave `battery_programs` and `generation_supplier` null. |

## Incorporated City of Pueblo (co-pueblo-pueblo-black-hills) — 12/15 populated standard fields
| Claim/field | Official URL and locator | Verdict | Qualification |
|---|---|---|---|
| City building permits handled by Southern Colorado Building Department | https://www.pueblo.us/463/Building-Permits — Permit Requirements | SOURCE-SUPPORTED | City SOCOBD hotline 719-543-0002, not the County permit portal. |
| Incorporated City vs unincorporated Pueblo County split | https://pueblopermits.com/ — City vs County Permits and 2026 transition | SOURCE-SUPPORTED | County Building Division now serves unincorporated County; City (and Boone) use SOCOBD. Verify location on jurisdiction map. |
| City rooftop solar routing needs Black Hills; ground mounts add City Planning | https://www.prbd.com/solarrouting.php — City of Pueblo Solar | SOURCE-SUPPORTED | This is a routing condition, not proof Black Hills supplies every city address. |
| City solar PV project routing and residential plans reviewed before permit | https://socobd.com/permits.php — Solar PV Forms; https://prbd.com/resplanrev.php — Residential Solar PV Info | SOURCE-SUPPORTED | The latter may be older; site explicitly sends routing through Pueblo Means Business. |
| Utility account eligibility and interconnection/commissioning | https://blackhillsenergy.com/services/electric-services/solar-program/colorado-solar-program and https://blackhillsenergy.com/services/electric-services/compliance — Colorado solar program and Interconnection process | SOURCE-SUPPORTED FOR BLACK HILLS ACCOUNTS | Customer must have active Black Hills electric service; utility review/meter process distinct from City permit. |
| Owner-occupant permit limits | https://socobd.com/permits.php — Permit Forms and Information; https://www.prbd.com/olpmt.php — Home Owners | SOURCE-SUPPORTED | Owners must occupy one-family home; rental property uses licensed contractor. |
| Detailed PV design drawings | https://web.prbd.com/pubs/permitforms/Solarguide.pdf — referenced basic guide | BLOCKED — VISUAL NOT VERIFIED | Web PDF screenshot failed. No mandatory detailed spec-sheet/one-line/roof-calculation claims from this source remain in draft. |
| Fee | https://www.socobd.com/plan-review.php — current residential solar review fee; https://prbd.com/feecalc.php — legacy calculator | CONTRADICTORY / UNKNOWN TOTAL | Current $319+$31.90 review versus legacy $319.73. Fee application and effective schedule scope require official reconciliation; `permit_fees` is null. |
| Interconnection utility email/phone | https://blackhillsenergy.com/services/electric-services/compliance — Informal pre-application request | SOURCE-SUPPORTED | bhesolar@blackhillscorp.com, 719-546-6463; no outreach made. |
| State property tax exemption | https://dpt.colorado.gov/renewable-energy — Residential Renewable Energy | CONDITIONAL | Not city cash incentive, as for other candidates. |

## Four additional source leads (not drafted as locality records yet)
- **Castle Rock:** https://www.crgov.com/m/FAQ explicitly states zoning and building permits are required for home solar; https://www.crgov.com/1887/Building and https://etrakitt9.crgov.com/ list adopted 2024 ICC, 2026 NEC effective June 30, 2026 and eTRAKiT. Missing official complete PV package/fee and address-level electric utility.
- **Greeley:** https://greeleyco.gov/business/permits-licenses-and-inspections provides general eTRAKiT building path, **not** solar-specific fee/checklist. https://greeleyco.gov/news/2026/20260810-contractor-license-required-for-permits-in-greeley-starting-january-1-2027/ announces contractor licensing effective Jan 1, 2027; don't project it backward into Nov 2026. Missing solar plan set and utility.
- **Golden:** https://aca-prod.accela.com/GOLDEN/Default.aspx is official building permit portal; it lists 2024 IRC/IBC and 2023 NEC and City limits address check. No current solar PV checklist or fee established.
- **Windsor:** https://register.windsorgov.com/137/Building-Permits lists Community Core application process, state electrical license and 2024 I-Codes effective Jan 1, 2026. No solar-specific City fee/documents. Do not add a full PV guide from generic building-permit directions alone.

## Remaining independent release gates
1. Owner device access to capture exact official source bytes, record SHA-256 and check archived/blocked pages (including Pueblo PDF). Current Remote Desktop device remains offline.
2. Full field-by-field claim mapping to captures and a **separately performed independent audit**, not the same research pass.
3. Project `validate-record`, evaluator, READY, Astro wrapper generation with guard-preserving frozen measurement cohort through 2026-12-16.
4. Exact canonical production Vercel identity and 86 partner routes preserved. No merge/deploy without the established release gate.
