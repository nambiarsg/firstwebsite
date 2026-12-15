# Personalization Test Plan: High-Frequency Customers (Bloomreach)

| | |
|---|---|
| **Owner** | Search Product Lead, Landmark Group |
| **Partner** | Bloomreach |
| **Status** | Draft for proposal |
| **Source** | Ecom Deep Dive: Search meeting (Richard / Shantini) |
| **Scope** | Centerpoint, Home Centre, Max, Splash (pilot on one brand first) |

Items marked **TBD** need baseline data from analytics before launch. Figures marked *proposed* are targets for discussion, not commitments.

---

## 1. Background and objective

Landmark is moving from Bloomreach "Classic" to ABR (Advanced Base Ranking). Key findings from the deep dive:

- Search is only 5%-15% of sessions. Category and browse ranking covers 85%-90% and is the biggest revenue lever.
- Home Centre customers scroll about 14 products before their first click (target: 3 or fewer). Overall grid CTR is about 2%.
- About 80% of shoppers are low-frequency or one-off buyers, so personalization signal is sparse. Testing across all users will make personalization look like a failure.
- Ranking formulas are changed manually each week, which prevents learning and removes baseline comparability.

**Objective:** determine whether personalization improves outcomes for high-frequency, logged-in customers, and find the minimum signal level at which it pays off.

**Out of scope:** low-frequency and anonymous traffic, formula changes during the test window, and new discovery technology pilots (e.g. Miros).

## 2. Principles

1. **One primary metric per brand**, agreed with brand leadership before launch, held for the whole test.
2. **Cohort-only testing.** Randomize inside the eligible high-signal cohort. Never compare against all traffic.
3. **Frozen baseline.** No changes to ranking weights, boosts or pins on either arm during the test.
4. **Statistical discipline.** 90%-95% confidence, holdout, and fixed sample size and duration. No peeking or early stopping on small shifts (e.g. +0.2% CR, +2.4% AOV).
5. **Segmented reporting** by brand, country and language (English vs. Arabic).

## 3. Experiments

### Experiment 1: Personalized category ranking vs. plain ABR (pilot)

**Hypothesis:** For logged-in, high-frequency customers, affinity-based re-ranking of category grids will increase revenue per session and reduce first-click position versus plain ABR, because the most relevant items surface in the top slots without changing user behavior.

| | |
|---|---|
| **Population** | Logged-in users in the eligible cohort (see section 4) |
| **Control** | Plain ABR, no personalization |
| **Treatment** | ABR plus personalization (affinity-based re-ranking) on category listing pages |
| **Pilot brand** | One brand first (Home Centre or Centerpoint) |
| **Split** | 50/50 within cohort (or 90/10 holdout if business risk requires; confirm power) |
| **Duration** | Fixed in advance; minimum two full business cycles, avoiding sale peaks unless both arms see the same promotion |

### Experiment 2: Cohort threshold test

**Hypothesis:** Personalization uplift depends on visit frequency. Uplift will be positive and significant for Platinum and weekly visitors and will fade toward zero for monthly visitors, which gives an evidence-based rule for who receives personalization.

| | |
|---|---|
| **Cohorts** | A: Platinum loyalty members. B: weekly visitors. C: monthly visitors |
| **Design** | Run the Experiment 1 comparison (personalized vs. plain ABR) separately within each cohort |
| **Output** | Uplift and confidence interval per cohort, and a recommended minimum signal threshold |

### Experiment 3: Personalization strength and affinity type

**Run only after Experiment 1 shows a significant baseline lift.**

**Hypothesis:** A lighter boost on the right affinity signal (brand, price band, colour, size) outperforms a heavy boost, and some signals contribute more than others.

| | |
|---|---|
| **Arms** | Light boost vs. strong boost; one affinity type per arm |
| **Rule** | Each arm's settings are fixed before launch and are not tuned during the test |
| **Output** | Recommended default strength and the highest-value signals per brand |

## 4. Audience definition

| Cohort | Definition | Status |
|---|---|---|
| Platinum | Logged-in loyalty Platinum members | Confirm tier definition and size, **TBD** |
| Weekly | Logged-in, at least 1 visit per week over the last 30 days | Confirm threshold, **TBD** |
| Monthly | Logged-in, at least 1 visit per month over the last 90 days | Confirm threshold, **TBD** |

Assignment rules:
- Randomize on a persistent logged-in user ID so users stay in one arm across sessions and devices.
- Users who are logged out are excluded from the analysis, not counted as control.
- Record cohort membership at assignment time, not at analysis time.

## 5. Metrics

### Primary metric (one per brand, agreed up front)

| Metric | Definition | Role |
|---|---|---|
| Revenue per session | Net revenue / sessions in cohort | Primary (or units per session if brand leadership prefers units) |

### Guardrail metrics (must not degrade)

| Metric | Rule |
|---|---|
| Gross margin per session | No significant decline |
| Zero-result rate | No increase |
| Page load / grid latency | No meaningful increase |
| Delivery speed in first 16 positions | Average delivery speed does not worsen |
| Discount / strikethrough density in first 16 positions | Does not increase (avoids brand erosion) |

### Diagnostic metrics (explain the result, not the decision metric)

| Metric | Baseline | Proposed target |
|---|---|---|
| First-click position (Home Centre) | about 14 | 3 or fewer (Richard's target); interim goal TBD |
| Grid CTR | about 2% overall | TBD after baseline by brand |
| Direct ATC share from product tile (search) | about 32%-44% | Maintain or improve |
| ATC rate from category grids | TBD (not tracked today) | Establish baseline |
| Conversion rate | TBD | Directional only |
| Average order value | TBD | Directional only |

### Reporting cuts

Brand, country, language (English / Arabic), device, cohort, page type (category vs. search).

## 6. Statistical design

| Item | Plan |
|---|---|
| Confidence level | 90%-95% (decide per brand before launch) |
| Power | 80% minimum |
| Minimum detectable effect (MDE) | Set from business value of the primary metric; **TBD** |
| Sample size | Calculate per cohort from baseline variance of revenue per session; **TBD** |
| Holdout | Required; control arm persists for the full duration |
| Decision rule | Ship only if the primary metric is significant at the chosen confidence level and no guardrail is breached |
| Peeking | Not allowed; interim looks are monitoring-only (guardrails and data quality) |

**Feasibility check (before launch):** Platinum and weekly cohorts are small. Compute the required test duration at the target MDE. If it is too long, reduce arms, widen the cohort, or accept a larger MDE. Do not launch an underpowered test.

## 7. Tracking and instrumentation prerequisites

- Extend search diagnostics (ATC share, CTR, first-click position) to category listing pages.
- Log experiment arm, cohort and user ID on every impression, click, ATC and purchase event.
- Track English and Arabic metrics separately in each country.
- Validate data quality (sample ratio mismatch, event completeness) before reading results.

## 8. Timeline (phases, no dates assumed)

1. **Alignment:** agree primary metric per brand, cohort definitions and confidence level with brand leadership and analytics (Derrick / Itti).
2. **Bloomreach readiness:** confirm segment-only personalization, category-page support, holdout support and measurement.
3. **Baseline and power analysis:** pull baselines, calculate MDE, sample size and duration.
4. **Pilot:** run Experiment 1 on one brand, cohort-only.
5. **Readout:** significance review against the decision rule.
6. **Follow-ups:** Experiment 2 and then 3. Expand to other brands and to search.

## 9. Questions for Bloomreach

1. Can personalization be enabled for a defined user segment only, with others receiving plain ABR?
2. Does personalization apply to category listing pages as well as search?
3. Which affinity signals are available, and can boost strength be configured per segment?
4. What holdout and measurement support is provided? Can results be exported at user level?
5. What minimum signal volume do they recommend, and what benchmarks exist from comparable retailers?
6. Can Clarity AI help define browse vs. direct-intent segments in fashion?
7. How does personalization interact with merchandising rules (pins, boosts) in ABR?

## 10. Risks and mitigations

| Risk | Mitigation |
|---|---|
| Underpowered cohorts | Power analysis first; fewer arms or longer duration |
| Merchandising tweaks mask the effect | Freeze formulas, boosts and pins on both arms |
| Logged-in/out leakage | Assign on persistent user ID; exclude logged-out sessions |
| Novelty effect or promo distortion | Minimum two business cycles; same promotions in both arms |
| Stakeholders anchoring on noisy interim numbers | Single readout at the end; analytics leadership aligned on data hygiene |
| Arabic results differ from English | Report and decide per language |

## 11. Decision framework

| Outcome | Action |
|---|---|
| Significant positive primary metric, guardrails clean | Roll out to the tested cohort; proceed to Experiments 2 and 3 |
| Inconclusive | Do not ship. Review power and signal; extend only if pre-planned |
| Significant negative or guardrail breach | Stop, diagnose, do not roll out |

## 12. Approvals

| Role | Name | Sign-off |
|---|---|---|
| Search Product Lead | | |
| Brand leadership | | |
| Analytics leadership | | |
| Bloomreach | | |
