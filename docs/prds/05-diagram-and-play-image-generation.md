# Diagram And Play Image Generation

## Goal

Give coaches visual outputs that are reliable enough for football use today and flexible enough to support richer AI-generated play imagery tomorrow.

## MVP scope

- Deterministic play diagrams generated from structured play definitions
- Diagram assets that can be saved, versioned, and attached to playbooks
- Support for clean exportable coach-style visuals rather than freeform illustrations
- Initial hooks for future stylized AI play-image generation

## Requirements

- Diagram generation must be driven by structured play data, not only prompt text
- The same play should render predictably across repeated exports
- Diagram assets should remain tied to a specific play version
- The UI should make it clear when an image is a deterministic diagram versus an AI-rendered concept
- Future AI image flows should consume the same structured play contract instead of inventing a parallel model

## Output layers

### Layer 1 - Deterministic diagrams

- formation layout
- motion markers
- route paths and blocking actions
- assignment labels and notes
- clean exports for install and presentation use

### Layer 2 - AI-generated play images

- stylized whiteboard or presentation variants
- marketing or recruiting-style visuals
- optional concept imagery that sits on top of the structured diagram contract

## Why deterministic first

- football staffs need clarity and repeatability more than novelty
- diagram structure becomes reusable input for later animation and film-overlay tools
- model-generated visuals alone are too inconsistent for the primary coaching workflow

## Acceptance criteria

- A saved play version can produce a stable diagram asset
- Diagram exports remain attached to the originating play version
- The data contract can support future AI image prompting without redesign
- The product clearly distinguishes trusted diagram outputs from experimental visual treatments

## Non-goals

- Full animation playback in v1
- Replacing diagram rendering with image prompting in v1
