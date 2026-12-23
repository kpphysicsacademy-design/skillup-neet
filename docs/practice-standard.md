# SkillUp Practice Standard v1

Pilot routes: `physics-si-prefixes-practice.html`, `physics-unit-systems-practice.html` and `physics-unit-conversion-practice.html`. This is an opt-in standard for future Physics, Chemistry, Maths and Biology practice pages, not a blanket CSS override of legacy pages.

## Visual and interaction contract

- One compact SkillUp header with subject, practice mode, back link, session streak and XP.
- Topic title and exactly two companion-mode links (Learn and Simulator) when both modes exist; retain them during questions, feedback and results.
- One question at a time; four options by default, stacked on mobile and desktop. Neutral white, blue selected, green correct, red incorrect. Correctness uses words as well as color.
- At least 48px controls, full text wrapping, no horizontal scroll at 320px, native radio keyboard navigation, visible focus, live feedback and semantic progress.
- A single main action: Check answer, then Continue / See results. Progress equals checked answers, not visited questions. The final result reports correct count, percent, XP and explanations for incorrect answers.
- Retry incorrect only or restart all. XP is 10 per correct answer for this local round (not account XP). Native session storage resumes the exact round in the same tab on refresh or return from companion pages; storage failure is nonfatal.
- Base assets are dependency-free and scoped to `.su-practice`. Do not stack legacy quiz theme or global override styles on this shell.

## Architecture and authoring

1. Copy the pilot HTML shell and replace subject, title, the three destination links, unique `data-topic`, and the initial progress count.
2. Keep the shared layout and IDs, then replace only the JSON question bank at `#practice-bank`. Each question has a stable unique `id`, `question`, `choices` (2–8 unique plain-text strings), zero-based `correctIndex`, and `explanation`. Never use HTML in the bank.
3. Increment the topic `data-version` when question IDs/order/choices/key change, so stale sessions cannot restore incompatible answers. Update cache-busting asset versions if shared assets change.
4. Reuse `assets/skillup-practice.css` for tokens/components and `assets/skillup-practice.js` for bank validation, session model, rendering, results and retry. New topics do not copy quiz logic or CSS.
5. Review all correct keys against explanations and subject material. The engine validates structure, not scientific truth. Preserve stable question IDs on minor copy edits.

## Audit of first route

The prior source duplicated CSS overrides for tabs and buttons, included unused learn/simulator UI styles, duplicated question position, used buttons without selected semantics, advanced displayed progress on Continue rather than Check, and keyed mistake retry by prompt text rather than stable IDs. The 30-question bank contained two answer-key errors: 7.2 mg equals 0.0072 g, and kilo-to-milli multiplies by 10⁶. Both keys corrected.

## Unit Systems migration

Unit Systems retains its 30 original MCQs and companion pages. The temperature question explicitly asks for the SI *base* unit of thermodynamic temperature (kelvin), avoiding ambiguity with degree Celsius. The original Firebase/auth guard, eye-shield compatibility script and shared navigation/PWA loader remain unchanged in behavior. Shared navigation now skips legacy theme and automatic topic-tab injection only for the opt-in `.su-practice` shell, so the two companion links and standard CSS are not overridden.

## Unit Conversion migration

Unit Conversion preserves all 30 questions and keys with consistent units in density, speed, force, and energy answer choices. The original Firebase/auth guard, eye-shield compatibility script, shared navigation/PWA loader, Learn and Simulator routes are retained. No additional legacy CSS or quiz logic is required.

## Mobile and deployment readiness

V1's CSS asset revision 2 reduces mobile spacing and keeps 48px answer and action touch targets. The service worker refreshes shared practice CSS/JS network-first and advances its cache version. The Physical Quantities release gate now expects the same current cache-busted stylesheet URL on all three existing Physical Quantities routes, without weakening its existing checks.

## Release checklist

- Run `node --test tests/practice-standard.test.cjs` and the site's existing release checks.
- Verify desktop and 320/390px mobile: question visible, both links accessible, all four choices fit, keyboard navigation and feedback text work.
- Test correct and incorrect choices, double-submit protection, final progress, both retries, and reload/return to session.
- Verify production route after GitHub Pages deployment; compare deployed release version, inspect visible question, and confirm both Learn/Simulator destinations.
- Migrate additional topics one at a time so topic-specific functions such as account sync, rich equations, diagrams and test modes are not lost.
