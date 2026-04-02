# Coaching Generation And Playbooks

## Goal

Turn a coach prompt, roster context, and opponent profile into structured outputs that feel like editable football work product instead of generic AI prose.

## MVP scope

- Game plan generation from opponent, roster, situational, and strategic inputs
- New play generation and existing play remix workflows
- Playbook organization with saved outputs and version history
- Structured output persistence for downstream diagrams and report linking

## Requirements

- The app must separate request inputs, generated output, and saved artifacts clearly
- Generated plans should include structure such as objectives, tendencies, calls, adjustments, and situational notes
- Plays should capture formation family, personnel, concept tags, and assignment-ready structured data
- Remix flows should preserve lineage to the source play or concept
- Coaches must be able to save generated artifacts into reusable playbooks

## Recommended output types

### Game plans

- opening script ideas
- base call sheet themes
- down-and-distance recommendations
- red zone and backed-up adjustments
- opponent tendency counters

### Play generation

- brand-new concepts from a prompt
- variation of a saved play
- counter off an existing core concept
- situational packages such as short yardage, red zone, or two-minute

### Playbook management

- save to named playbooks
- version play definitions over time
- attach notes, tags, and diagram assets
- keep source prompts and output metadata for future refinement

## Explainability rule

Generated football outputs should explain why they exist whenever possible:

- what opponent tendency does this target?
- what personnel or formation advantage does it assume?
- what game situation makes it valuable?

Avoid empty phrasing like `here is your plan` without football reasoning.

## Acceptance criteria

- A user can submit a coaching request and receive a structured result
- A saved play remains diagram-ready and remixable later
- A playbook can collect generated and manually edited plays together
- Output metadata remains inspectable enough to support quality review and future evaluation

## Non-goals

- Full collaborative whiteboarding in v1
- Automated headset-to-call-sheet translation in v1
