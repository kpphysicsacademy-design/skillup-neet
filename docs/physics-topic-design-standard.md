# SkillUp Physics topic design standard

Unit 1 (Physics & Measurement) is the reference rollout: 20 concepts, 77 existing routes.

## Visual contract

- Use the shared, versioned `assets/skillup-physics-topic.css` stylesheet. Its colors and spacing are aligned with the existing SI Prefixes Practice Standard.
- Add `data-unit-design="learn|simulator|practice"` to the body of a split route; use `combined` for a single-page mode controller.
- Use a visible `h1[data-unit-heading]` for the topic and current mode.
- Use `[data-unit-nav]` for the two alternative learning destinations. Split routes use `data-unit-mode` for each link; hide the current mode, not either alternative. Keep combined-mode tab controllers intact.
- Keep a 720px maximum content column, readable dark text, white neutral answers, blue selection, green correct feedback, and red incorrect feedback. Maintain visible keyboard focus, mobile tap targets, and no forced visibility of hidden quiz or simulator panels.
- Retain the existing question bank, quiz scoring, feedback, simulator calculations, progress ownership, authentication and completion logic. The rollout is a presentation migration, not a question-bank/engine migration.

- Use SI Prefixes as the visual reference in Learn, Simulator and Practice: white content cards, plain progress indicators, paired navigation buttons and uncluttered titles. Do not show numbered mode-step banners or generic practice instructions that duplicate the actual progress indicator. Retain useful instructional content, real progress and authentication.

## Verification

Run `python3 tests/test_physics_topic_release.py` before publishing. It gates the existing Physical Quantities release contract and verifies Unit 1 coverage, navigation targets, quiz control IDs, explicit answer states and the network-first theme policy.

Browser QA should confirm the question text at mobile and desktop widths, selection states, feedback, advancement, retry, Learn/Simulator links, formula readability and simulator controls. Verify authentication and saved progress with a normal test account; static checks alone are not evidence of runtime behavior.


## Whole-path central architecture

The Physics home path reads the existing 20 × 20 curriculum dataset. Both legacy
concept gateways use `assets/skillup-physics-routes.js` as the only route registry.
The audit records 400 entries and 397 distinct destinations, including three
shared destinations retained to protect existing progress identities.

The deployment calls `node scripts/standardize-physics-topics.cjs --apply` before
SEO enrichment and artifact packaging. The script inventories every root-level
individual Physics topic route, preserves Unit 1's qualified source markup,
and attaches the versioned topic stylesheet and presentation adapter to all
other applicable routes. Split routes receive a consistent heading and two
real alternate-mode links. Combined routes retain their native button
controllers and support a direct `?mode=learn|simulator|practice` entry.
Older topics missing independent mode destinations retain their real links and
are listed in the audit rather than receiving invented educational content.

The generator does not alter the existing inline script bytes, external script
references, question banks, saved-progress keys, authentication, simulator
calculations or quiz logic. Changes to individual visual templates should be
made in `assets/skillup-physics-topic.css` and the adapter, not by duplicating CSS
into hundreds of topics. The published artifact—not raw legacy source pages—is
the assembled design.

### Release checks

- `node scripts/physics-route-integrity.cjs`: curriculum destination inventory.
- `node --test tests/physics-central-architecture.test.cjs`: registry and source
  preservation contracts.
- `node scripts/standardize-physics-topics.cjs --apply --report /tmp/physics-central-routes.json`:
  assemble the production UI; audit individual legacy exceptions.
- The central architecture browser workflow checks assembled mobile topic
  pages, the two alternate mode controls, question visibility, palette,
  horizontal overflow and representative combined-mode switching. The
  existing Unit 1 browser and owner-scoped persistence qualification remains
  independent.
