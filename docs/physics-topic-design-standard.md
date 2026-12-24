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
