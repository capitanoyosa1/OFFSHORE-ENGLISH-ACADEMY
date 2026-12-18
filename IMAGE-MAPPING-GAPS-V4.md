# V4 vocabulary image mapping gaps

Audit date: 2026-12-17
Branch: `integration-audited-v4`

## Current verified mapping inventory

- Unique vocabulary terms in `course-data1.js` through `course-data16.js`: **880** (counted from the module-level and lesson-level `vocabulary` arrays; 55 terms per module).
- Exact term-map entries in `js/oea-term-image-map.js`: **643**; all keys and paths are unique.
- Direct term-image entries in `js/oea-visual-map.js`: **14**; all 14 binary paths exist.
- Unique course vocabulary terms covered by the union of both maps: **649 / 880**.
- Course vocabulary terms still missing a dedicated exact image: **231**.
- Generated batch image binaries present in the Git tree: **643 / 643** across batches 13–38; every path referenced by the 643-entry term map exists.
- Total image files under `assets/` in the branch: **704** (includes term images, module photos, instructor/scene assets and other supporting visuals).
- The 14 direct `assets/terms/` files are additional to the 643 generated-batch PNGs; some direct mappings overlap vocabulary already covered by the generated-batch map.

**Important distinction:** a mapped path and a present binary prove technical availability in this branch; they do not prove that the illustration has passed visual QA or has been approved for production.

## Visual QA status of batches 13–38

The individual QA ledger dated 2026-12-15 contains 643 image records:

- **488 REWORK**
- **155 NEEDS SUBJECT-MATTER CHECK**
- **0 marked approved** in that QA ledger
- The ledger says `No production integration` for all 643 and records contact-sheet review only; full-resolution validation was pending.

The Git branch now contains all 643 binaries and their 643 map references (branch head dated 2026-12-16). This later technical presence does not supersede the earlier visual QA decisions. Treat those assets as **present and mapped, but not visually approved for production** until full-resolution review and disposition are completed.

## Reconciliation of the 45-term worklist

- All **45 / 45** target image binaries checked from the worklist exist in this branch.
- Each target is represented by a current map key or a shorter course-term key pointing to its corresponding image asset.
- The 643-image QA ledger classifies these 45 target images as **37 REWORK** and **8 NEEDS SUBJECT-MATTER CHECK**; none is marked approved.
- The 32-row candidate-disposition register breaks down as **17 visual candidates requiring individual review**, **15 OCR-only candidates not staged**, and **13 with no confirmed image**. The 17 visual candidates include the 13 selected package images and 4 excluded composite/multi-panel candidates.
- Full-resolution visual QA of the 13 selected candidate PNGs was completed on 2026-12-17 for vocabulary/learning use: **11 APPROVED_FOR_LEARNING**, **1 HOLD_SUBJECT_MATTER** (navigation-light-configuration; verify light orientation/placement), and **1 HOLD_CLEANUP** (rest-hour-record; remove unrelated “45/45 images reworked/Approved” overlay).
- Approval is limited to visual association in the learning course, not operational instruction or technical certification. The 11 approved candidates are packaged in `OEA-13-VISUAL-QA-2026-12-17.zip`; the two held images are included separately with reasons. The package is a local deliverable and has **not** been committed to GitHub or mapped into production.
- The 45-row OCR status file is not a reliable binary-integration status: its note explicitly says OCR was incomplete and no binary integration had been performed. GitHub verification now confirms the target binaries are present.
- This 45-term worklist is a replacement/QA worklist, not 45 additional missing vocabulary terms.

## New local candidate package — 2026-12-17

- The inventory CSV named `OEA-157-IMAGE-INVENTORY.csv` actually contains **158** PNG records.
- All 158 SHA-256 hashes are unique; no exact binary duplicates were found in that inventory.
- A separate staging package contains 17 visual candidates; 13 were selected into a proposed integration package and 4 composite/multi-panel candidates were excluded from that package pending further review/cropping.
- The 13 selected candidates are **not committed to GitHub and not approved in the course inventory**. Do not count them as integrated or production-approved.

## Offline availability

`sw.js` currently uses cache `oea-course-v40-instructor-close`. Its install-time CORE list includes 60 asset paths, but does not precache the 643 generated-batch PNGs. The fetch handler caches same-origin images after they are requested successfully. Therefore, a generated-batch image is not guaranteed to be available offline until it has been loaded at least once on that device. Preloading all 643 at install would be data/storage intensive; a controlled per-module download is the safer next implementation.

## Remaining terms without a dedicated exact image

These 231 terms currently fall back to contextual shipboard imagery rather than a dedicated exact-term illustration:

- 500 metre zone
- acknowledgement of receipt
- action owner
- actuator stroke test
- alarm acknowledgement
- approach
- approach corridor
- approach suspension
- assign
- authorization status
- available
- backload manifest
- backup circuit
- banksman
- barrier
- bearing housing
- bridge logbook
- briefing
- budget approval
- burst protection sleeve
- calibration certificate
- carbon copy recipient
- cargo clearance
- cargo readiness
- cargo receipt
- cargo tally
- cargo transfer
- chain lashing
- chain of command
- check
- clearance
- clearance request
- closed loop response
- component traceability
- condition
- confirm
- conning officer
- consignment note
- consignment tracking
- corrective instruction
- course alteration
- crew
- crew complement
- crew familiarization
- critical spare
- cross check
- current direction
- customs clearance
- damaged insulation
- decision log
- deck cargo list
- defect notification
- defective repeater
- deficient lighting
- delay
- delivery discrepancy
- delivery lead time
- delivery note
- delivery schedule
- department assignment
- designated work leader
- dispatch advice
- drive shaft
- dropped object risk
- email subject line
- estimated waiting period
- exclusion zone
- eye protection
- filter element
- flange gasket
- follow up deadline
- formal salutation
- freight forwarder
- function test
- goods receipt inspection
- goods received note grn
- hand signal
- handover
- handover point
- hard hat
- hazard
- holding position
- hose coupling
- hose pressure test
- hose string
- hydraulic accumulator
- hydraulic power pack
- installation manager
- instruction
- intermittent fault
- isolation tag
- job safety analysis
- lead time
- lifting supervisor
- line of fire
- linear actuator
- lockout device
- logbook
- manifold block
- manifold connection
- manoeuvring clearance
- manual handling
- manufacturer s part number
- material requisition
- meeting agenda
- minimum stock quantity
- minutes of meeting
- night order book
- offloading sequence
- oil contaminated deck
- operational delay
- operational limit
- operational status
- order execution
- outgoing officer
- outstanding item
- overdue shipment
- packing list
- permission
- permission to proceed
- permit conditions
- personnel directory
- personnel transfer
- pinch point
- piston rod
- platform
- platform access permit
- platform control
- platform radio identifier
- platform reference point
- port agent
- post repair inspection
- ppe
- pre job briefing
- pressure decay test
- pressure gauge
- pressure test
- proceed
- procurement officer
- protective gloves
- pump casing
- purchase order
- radio check
- radio check protocol
- rank insignia
- read back
- readiness report
- relief pressure setting
- relief valve
- relieving officer
- repair scope
- report
- reporting line
- restricted access
- return to service approval
- revised arrival time
- revised eta
- risk assessment
- safe
- safe work method
- safety footwear
- safety harness
- sea state limit
- seal kit
- service quotation
- shaft seal
- shipment reference
- shore base inventory
- sign on record
- signal loss
- simultaneous operations
- solenoid valve
- spare parts request
- speed reduction request
- stand off distance
- standby
- standby area
- standby position
- standing orders
- status
- steering gear alarm
- stock level
- stop work
- stop work authority
- supervise
- supervisor check
- supplier invoice
- supply base
- supporting documentation
- task
- task allocation
- task briefing
- task sequence
- team
- technical datasheet
- technical specification
- technician service report
- tensioning lever
- test bench
- test instrument calibration
- tool
- tool tether
- toolbox record
- toolbox talk
- transfer checklist
- transfer hose
- transfer postponement
- transfer readiness
- transport arrangement
- understand
- unguarded machinery
- update
- vendor lead time
- vessel call sign
- vessel delivery window
- vhf working channel
- vibration reading
- visibility restriction
- warehouse release note
- watch
- wave period
- weather observation
- weather operating window
- wind gust
- work completion
- work completion certificate
- work party
- work sequence
- worksite
- worksite barricade
- worksite handover

## Audit interpretation

- The project does **not** have 880 image files; it has 880 unique vocabulary terms.
- Current exact-image mapping coverage is **649 terms**; **231 terms remain without a dedicated exact image**.
- The 643 generated-batch images are technically present and mapped, but their QA ledger still contains 488 REWORK and 155 subject-matter checks. Do not label them visually approved.
- The 13 new candidate images remain proposals pending user approval and subsequent repository integration.
- No files on `main` were changed by this reconciliation.


## Mandatory visual acceptance baseline — confirmed 2026-12-18

All future image review, recovery, replacement, and integration must compare candidates against the already approved and integrated OEA visual assets, including the corrected Career Progression reference where officer ranks are shown. Completing the image count is not a reason to lower the visual standard.

Acceptance requirements:

- Consistent OEA identity and polished professional finish; where illustrated people are used, use adult, professional semi-realistic anime proportions and coherent merchant-marine uniforms/rank insignia.
- Merchant-marine/offshore vessel context, not military-navy styling.
- One clear learning subject and a composition that communicates the vocabulary term at a glance. Avoid unrelated multi-panel collages, comic strips, excessive borders, large decorative numbering, and title/text blocks that dominate or obscure the scene.
- No unintended Spanish text, spelling errors, malformed lettering, unrelated approval marks, watermarks, or embedded status labels. A short relevant label may remain only when it supports rather than replaces the visual association.
- Consistent visual quality, lighting, palette, anatomy, and maritime context with approved OEA examples. A candidate can be semantically relevant yet still fail visual acceptance.
- Keep technical/operational subject-matter checks separate from visual-style approval. A visually acceptable image can remain HOLD for a factual maritime check.
- HOLD is not REWORK: use HOLD only when a specific resolvable question remains. Use REWORK when the image itself fails the OEA visual standard or cannot serve as a clean standalone vocabulary image.

### Full-resolution spot recheck — batch 13

On 2026-12-18, four batch-13 REWORK assets were retrieved from the audited branch and inspected individually at full resolution: abandon-ship-signal.png, alarm-panel.png, all-stations-call.png, and announcement-script.png. All four retain the previously recorded REWORK disposition: cropped/label-dominant infographic panels rather than the required clean, scene-led OEA illustration style. They remain present/mapped but are not approved and must not be integrated as production-approved images. This is a four-image spot recheck, not completion of the remaining 643-image full-resolution audit.


### Batch 13 full-resolution disposition — completed 2026-12-18

All 25 batch-13 images were individually retrieved from the branch and visually inspected at full resolution. Result: **25/25 fail the current OEA visual acceptance baseline**. The 22 originally labelled REWORK remain REWORK. The three originally labelled NEEDS SUBJECT-MATTER CHECK (heavy-weather-precautions.png, lifeboat-station.png, weather-warning.png) also fail the visual-style gate; their maritime accuracy should be revisited only if recreated. None is approved for production integration. The existing files and map entries remain untouched; this is a QA disposition, not an asset replacement or production integration.


### Batch 14 full-resolution disposition — completed 2026-12-18

All 25 batch-14 images were individually retrieved from the branch and visually inspected at full resolution. Result: **25/25 fail the current OEA visual acceptance baseline**. The 19 originally labelled REWORK remain REWORK. The six originally labelled NEEDS SUBJECT-MATTER CHECK (emergency-fire-pump.png, fire-boundary.png, fire-hose-coupling.png, fire-main-photo.png, hydrant-valve.png, weather-related-cancellation.png) also fail the visual-style gate; subject-matter validation should be repeated only on redesigned replacements. None is approved for production integration. The files and map entries remain untouched.

Cumulative full-resolution individual review of the 643 generated-batch images: **50 / 643 reviewed** (all 50 fail visual acceptance; 593 remain to be individually reviewed). This count is separate from the 880 course vocabulary terms and from the 13 candidate-package review.


### Batch 15 full-resolution disposition — completed 2026-12-18

All 25 batch-15 images were individually retrieved and inspected at full resolution. Result: **25/25 fail the current OEA visual acceptance baseline**. The 22 originally labelled REWORK remain REWORK. The three originally labelled NEEDS SUBJECT-MATTER CHECK (collision-alarm-response.png, collision-bulkhead.png, portable-submersible-pump.png) also fail the visual-style gate; any operational/factual validation belongs to a redesigned replacement. None is approved for production integration. The files and map entries remain untouched.

Cumulative full-resolution individual review of the 643 generated-batch images: **75 / 643 reviewed** (all 75 fail visual acceptance; 568 remain to be individually reviewed). This count is separate from the 880 course vocabulary terms and the 13 candidate-package review.


### Batch 16 full-resolution disposition — completed 2026-12-18

All 25 batch-16 images were individually retrieved and inspected at full resolution. Result: **25/25 fail the current OEA visual acceptance baseline**. The 19 originally labelled REWORK remain REWORK. The six originally labelled NEEDS SUBJECT-MATTER CHECK (cargo-basket.png, cargo-net.png, crane-radius.png, lifting-frame.png, lifting-plan.png, shackle-pin.png) also fail the visual-style gate; their maritime/operational accuracy should be checked only on redesigned replacements. None is approved for production integration. The files and map entries remain untouched.

Cumulative full-resolution individual review of the 643 generated-batch images: **100 / 643 reviewed** (all 100 fail visual acceptance; 543 remain to be individually reviewed). This count is separate from the 880 course vocabulary terms and the 13 candidate-package review.


### Batch 17 full-resolution disposition — completed 2026-12-18

All 25 batch-17 images were individually retrieved and inspected at full resolution. Result: **25/25 fail the current OEA visual acceptance baseline**. The 14 originally labelled REWORK remain REWORK. The 11 originally labelled NEEDS SUBJECT-MATTER CHECK (azimuth-thruster-unit.png, crane-operator-cab.png, dp-capability-plot.png, lifting-accessory-register.png, load-cell.png, position-reference-weighting.png, reference-offset-trend.png, thrust-allocation-error.png, thruster-overload.png, uncommanded-thrust.png, weather-criterion.png) also fail the visual-style gate; the technical checks must be repeated on redesigned replacements. None is approved for production integration. The files and map entries remain untouched.

Cumulative full-resolution individual review of the 643 generated-batch images: **125 / 643 reviewed** (all 125 fail visual acceptance; 518 remain to be individually reviewed). This count is separate from the 880 course vocabulary terms and the 13 candidate-package review.


### Batch 18 full-resolution disposition — completed 2026-12-18

All 25 batch-18 images were individually retrieved and inspected at full resolution. Result: **25/25 fail the current OEA visual acceptance baseline**. The 13 originally labelled REWORK remain REWORK. The 12 originally labelled NEEDS SUBJECT-MATTER CHECK (ais-target.png, arpa-vector.png, dp-alert-consequence.png, dp-annual-trials.png, dp-operating-mode.png, position-keeping-capability.png, position-reference-coverage.png, radar-overlay.png, reference-disagreement.png, reference-sensor-status.png, thruster-feedback-signal.png, thruster-response-time.png) also fail the visual-style gate; their maritime/operational validation must be performed on redesigned replacements, not inferred from these graphics. None is approved for production integration. The files and map entries remain untouched.

Cumulative full-resolution individual review of the 643 generated-batch images: **150 / 643 reviewed** (all 150 fail visual acceptance; 493 remain to be individually reviewed). This count is separate from the 880 course vocabulary terms and the 13 candidate-package review.


### Batch 19 full-resolution disposition — completed 2026-12-18 (reassessed against confirmed OEA standard)

All 25 batch-19 images were individually retrieved and inspected at full resolution. Unlike batches 13–18, these images do meet the OEA professional semi-realistic anime visual direction: adult merchant-marine officers where shown, recognizable offshore/merchant-vessel context, coherent navy/blue maritime palette, clean subject-led compositions, and labels/diagrams that support rather than replace the visual association. The previously used blanket rejection of all infographic/labelled images is too strict and is not consistent with the user's clarified acceptance rule for quick vocabulary-learning visuals. Therefore the contact-sheet REWORK decision is superseded for the following 20 images, limited to visual/learning approval:

**19 APPROVED_FOR_LEARNING (visual gate passed):** shallow-contour.png; squat-effect.png; vts-reporting-point.png; traffic-separation-zone.png; fairway-speed.png; pilot-boarding-speed.png; wheel-order.png; fog-lookout-sector.png; blind-pilotage.png; engine-readiness-status.png; barometric-tendency.png; apparent-wind.png; swell-direction.png; visibility-range.png; master-pilot-exchange.png; bridge-resource-allocation.png; challenge-response-protocol.png; navigational-warning-update.png; backload-list.png.

**6 HOLD (visual gate passed; factual/subject-matter verification required before final approval):** under-keel-clearance.png; sound-signal-interval.png; radar-range-scale.png; weather-routing-advice.png; position-cross-check.png; deck-cargo-manifest.png. Keep these as HOLD, not REWORK: the remaining questions concern the maritime content/values/context, not the OEA visual style.

None of these 25 images has been copied into production, remapped, or committed as an integrated asset. This is a visual QA disposition only; all original files and map entries remain untouched. Approval is for vocabulary/learning association and does not certify operational procedures or technical correctness.

Cumulative full-resolution individual review of the 643 generated-batch images: **175 / 643 reviewed**; **19 visual approvals for learning**, **6 HOLD for subject-matter verification**, **150 not approved/rework** from batches 13–18; **468 remain to be individually reviewed**. This count is separate from the 880 course vocabulary terms and the 13 candidate-package review.


### Batch 20 full-resolution disposition — completed 2026-12-18

All 25 batch-20 images were individually retrieved and inspected at full resolution against the approved OEA style. **All 25 pass the visual gate**: polished semi-realistic anime finish, adult merchant-marine/offshore context where people appear, consistent blue/navy maritime palette, clean compositions, and a clear vocabulary association. Labels, equipment panels, and simple checklists are retained only where they support the term; they do not displace the main visual.

**22 APPROVED_FOR_LEARNING (visual gate passed):** bulk-transfer.png; dry-bulk.png; liquid-mud.png; brine-supply.png; potable-water-transfer.png; base-oil-tank.png; cement-discharge.png; bulk-hose-coupling.png; pumping-capacity.png; cargo-rail.png; offshore-container.png; deck-load-arrangement.png; loading-rate.png; offloading-rate.png; backload-inspection.png; returned-equipment-list.png; backload-acceptance.png; damaged-cargo-report.png; return-manifest.png; cargo-rejection-notice.png; deck-cargo-sequence.png; hose-watch.png.

**3 HOLD (visual gate passed; factual/operational content check required):** cargo-securing-plan.png (confirm checklist wording and representation); tank-sounding.png (confirm the depicted sounding method is appropriate to the term); cargo-quantity-record.png (confirm units/quantity examples are consistent with the cargoes shown). These are not REWORK: their OEA visual style is acceptable.

No image has been copied into production, remapped, or committed as an integrated asset. Original binaries and map entries remain untouched. Approval is for vocabulary/learning association only, not operational instruction or technical certification.

Cumulative full-resolution individual review of the 643 generated-batch images: **200 / 643 reviewed**; **41 APPROVED_FOR_LEARNING (visual gate passed)**, **9 HOLD (subject-matter verification)**, **150 REWORK / not approved**, **443 remain to be individually reviewed**. This count is separate from the 880 course vocabulary terms and the 13 candidate-package review.


### Batch 21 full-resolution disposition — completed 2026-12-18

All 25 batch-21 images were individually retrieved and inspected at full resolution against the approved OEA visual baseline. **All 25 pass the visual gate**: coherent professional semi-realistic anime style, merchant/offshore work context, navy/blue maritime palette, and clear subject-led learning composition. The use of equipment labels, forms, and simple diagrams is acceptable when it supports the vocabulary association.

**17 APPROVED_FOR_LEARNING (visual gate passed):** transfer-manifold-valve.png; cargo-watchkeeper.png; client-representative.png; service-completion-notice.png; operational-performance-report.png; service-request-reference.png; client-acceptance-signature.png; tank-vent-head.png; cargo-sample-bottle.png; bulk-tank-valve.png; deck-cargo-securing-inspection.png; loading-sequence-revision.png; cargo-transfer-log.png; backload-segregation.png; offshore-supply-manifest.png; cargo-documentation-pack.png; transfer-rate-limitation.png.

**8 HOLD (visual gate passed; subject-matter verification required):** suspended-transfer.png (verify sign/phrase matches intended use); hose-pressure-certificate.png (verify certificate fields and rating context); cargo-segregation-plan.png (verify segregation legend); cargo-hose-pressure-rating.png (verify pressure-rating representation); bulk-transfer-checklist.png (verify checklist sequence/wording); cargo-compatibility-chart.png (verify compatibility matrix); tank-capacity-allowance.png (verify capacity/ullage terminology); hose-drain-procedure.png (verify depicted operation and safe context). These are HOLD, not REWORK: no visual-style failure was found.

No image has been copied into production, remapped, or committed as an integrated asset. Original binaries and map entries remain untouched. Approval is for vocabulary/learning association only, not operational instruction or technical certification.

Cumulative full-resolution individual review of the 643 generated-batch images: **225 / 643 reviewed**; **58 APPROVED_FOR_LEARNING (visual gate passed)**, **17 HOLD (subject-matter verification)**, **150 REWORK / not approved**, **418 remain to be individually reviewed**. This count is separate from the 880 course vocabulary terms and the 13 candidate-package review.


### Batch 22 full-resolution disposition — completed 2026-12-18

All 25 batch-22 images were individually retrieved and inspected at full resolution against the approved OEA visual baseline. **All 25 pass the visual gate**: consistent professional semi-realistic anime finish, adult merchant/offshore personnel, recognizable vessel/transfer context, coherent maritime palette, and clear learning association. Labels, forms, and simple signage are acceptable where they support the subject.

**20 APPROVED_FOR_LEARNING (visual gate passed):** cargo-delivery-discrepancy.png; deck-cargo-lashing-inspection.png; offshore-service-report.png; passenger-manifest.png; boarding-arrangement.png; handhold-position.png; lifejacket-inspection.png; passenger-count.png; coxswain.png; significant-wave-height.png; abort-point.png; speed-restriction.png; boarding-platform.png; embarkation-brief.png; disembarkation-point.png; passenger-accountability.png; safe-transfer-zone.png; crew-transfer-manifest.png; transfer-coordinator.png; service-completion-notice.png.

**5 HOLD (visual gate passed; subject-matter verification required):** embarkation-ladder.png (verify the depicted ladder arrangement and transfer context); transfer-basket.png (verify basket type and safe-transfer context); step-over-point.png (verify the depicted transfer interface); transfer-weather-window.png (verify the criteria shown); transfer-limit.png (verify the stated criteria and terminology). These are HOLD, not REWORK: no visual-style failure was found.

No image has been copied into production, remapped, or committed as an integrated asset. Original binaries and map entries remain untouched. Approval is for vocabulary/learning association only, not operational instruction or technical certification.

Cumulative full-resolution individual review of the 643 generated-batch images: **250 / 643 reviewed**; **78 APPROVED_FOR_LEARNING (visual gate passed)**, **22 HOLD (subject-matter verification)**, **150 REWORK / not approved**, **393 remain to be individually reviewed**. This count is separate from the 880 course vocabulary terms and the 13 candidate-package review.


### Batch 23 full-resolution disposition — completed 2026-12-18

All 25 batch-23 images were individually retrieved and inspected at full resolution against the approved OEA visual baseline. **All 25 pass the visual gate**: consistent professional semi-realistic anime finish, adult merchant/offshore personnel, recognizable vessel-to-platform transfer context, coherent maritime palette, and clear vocabulary association. Text panels, checklists, and simple diagrams are acceptable where they support the learning subject.

**19 APPROVED_FOR_LEARNING (visual gate passed):** receiving-vessel.png; personnel-handover.png; passenger-safety-announcement.png; boarding-sequence.png; arrival-notification.png; departure-confirmation.png; passenger-assistance-request.png; transfer-fender.png; embarkation-gate.png; passenger-restraint.png; non-slip-step.png; crew-transfer-log.png; transfer-approach-briefing.png; coxswains-standing-order.png; passenger-transfer-certificate.png; landing-site-assessment.png; transfer-communication-channel.png; passenger-briefing-card.png; passenger-count.png.

**6 HOLD (visual gate passed; subject-matter verification required):** transfer-suspension-signal.png (verify the intended signal/convention); maximum-operating-sea-state.png (verify the sea-state scale/threshold); bow-approach-angle.png (verify the represented approach geometry); relative-vessel-movement.png (verify the movement association); weather-standby-threshold.png (verify threshold criteria); transfer-cancellation-criterion.png (verify criteria and checklist logic). These are HOLD, not REWORK: no visual-style failure was found.

No image has been copied into production, remapped, or committed as an integrated asset. Original binaries and map entries remain untouched. Approval is for vocabulary/learning association only, not operational instruction or technical certification.

Cumulative full-resolution individual review of the 643 generated-batch images: **275 / 643 reviewed**; **97 APPROVED_FOR_LEARNING (visual gate passed)**, **28 HOLD (subject-matter verification)**, **150 REWORK / not approved**, **368 remain to be individually reviewed**. This count is separate from the 880 course vocabulary terms and the 13 candidate-package review.


### Batch 24 full-resolution disposition — completed 2026-12-18

All 25 batch-24 images were individually retrieved and inspected at full resolution against the approved OEA visual baseline. **All 25 pass the visual gate**: consistent professional semi-realistic anime finish, maritime/offshore equipment and crew context, clean compositions, and clear vocabulary association. Text labels, signs, forms, and equipment close-ups are acceptable where they support the learning subject.

**20 APPROVED_FOR_LEARNING (visual gate passed):** crew-boat-fendering.png; passenger-transfer-manifest.png; transfer-station-keeping.png; boarding-assistance-team.png; landing-facility-status.png; transfer-risk-assessment.png; personnel-transfer-record.png; hydrostatic-test.png; liferaft-painter.png; hydrostatic-release-unit.png; extinguisher-pressure-indicator.png; epirb-battery.png; sart-battery.png; lifeboat-engine.png; release-hook.png; rescue-boat.png; emergency-lighting.png; escape-route-marking.png; muster-station-sign.png; fire-door-seal.png.

**5 HOLD (visual gate passed; factual/subject-matter verification required):** passenger-accommodation-limit.png (the displayed capacity is context-specific and must not be generalized); extinguisher-service-tag.png (verify service/next-service dates and tag fields); breathing-air-cylinder.png (verify the shown pressure/rating and equipment context); equipment-service-interval.png (verify service intervals against applicable equipment/manufacturer requirements); inspection-finding.png (verify statuses and example findings). These are HOLD, not REWORK: no visual-style failure was found.

No image has been copied into production, remapped, or committed as an integrated asset. Original binaries and map entries remain untouched. Approval is for vocabulary/learning association only, not operational instruction or technical certification.

Cumulative full-resolution individual review of the 643 generated-batch images: **300 / 643 reviewed**; **117 APPROVED_FOR_LEARNING (visual gate passed)**, **33 HOLD (subject-matter verification)**, **150 REWORK / not approved**, **343 remain to be individually reviewed**. This count is separate from the 880 course vocabulary terms and the 13 candidate-package review.


### Batch 25 full-resolution disposition — completed 2026-12-18

All 25 batch-25 images were individually retrieved and inspected at full resolution against the approved OEA visual baseline. **All 25 pass the visual gate**: professional semi-realistic anime style, coherent merchant/offshore vessel and machinery context, consistent navy/blue palette, clear composition, and legible learning association. The use of panels, forms, checklists, and equipment close-ups supports rather than replaces the subject.

**18 APPROVED_FOR_LEARNING (visual gate passed):** defect-register.png; replacement-record.png; operational-readiness.png; work-order-number.png; overdue-task.png; maintenance-history.png; service-due-date.png; additional-safeguard.png; safety-committee-minutes.png; corrective-action-owner.png; close-out-evidence.png; lesson-learned-bulletin.png; safety-observation-card.png; fire-extinguisher-seal.png; fire-damper-test.png; lifeboat-inventory-sheet.png; breathing-apparatus-facepiece.png; emergency-light-battery.png.

**7 HOLD (visual gate passed; terminology/technical content verification required):** planned-maintenance-system.png (verify due/scheduled status labels); risk-matrix.png (verify axis and risk-band convention); likelihood-rating.png (verify likelihood category wording); severity-rating.png (verify severity category wording); risk-tolerance.png (verify ALARP/tolerance diagram convention); statutory-survey.png (verify survey scope/context); class-recommendation.png (verify recommendation wording and classification context). These are HOLD, not REWORK: no visual-style failure was found.

No image has been copied into production, remapped, or committed as an integrated asset. Original binaries and map entries remain untouched. Approval is for vocabulary/learning association only, not operational instruction or technical certification.

Cumulative full-resolution individual review of the 643 generated-batch images: **325 / 643 reviewed**; **135 APPROVED_FOR_LEARNING (visual gate passed)**, **40 HOLD (subject-matter verification)**, **150 REWORK / not approved**, **318 remain to be individually reviewed**. This count is separate from the 880 course vocabulary terms and the 13 candidate-package review.
