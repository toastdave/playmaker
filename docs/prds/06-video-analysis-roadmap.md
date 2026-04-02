# Video Analysis Roadmap

## Goal

Add video analysis quickly after the text-first launch by reusing the same canonical entities, job system, and report structures instead of building a separate film product.

## Near-term promise

Playmaker is text-first at launch, but the platform should be ready to move into film uploads, tagged clips, and report enrichment soon after the MVP foundation is live.

## First video slice

- upload game or practice footage
- persist source video assets in object storage
- create durable analysis jobs for film processing
- extract clips, segments, or snap ranges
- attach findings to players, teams, or existing scouting reports

## Early roadmap stages

### Stage 1 - Video-ready foundation

- object storage in place
- video asset tables in schema
- analysis job states and generated artifact tables
- report sections able to attach future clip evidence

### Stage 2 - Upload and segmentation

- upload game footage
- create stored source assets and metadata
- segment video into reusable ranges or snaps
- expose queued, running, and completed processing states

### Stage 3 - Formation and tendency extraction

- detect offensive and defensive looks where model quality is acceptable
- identify repeated concepts and tendencies
- generate tagged findings tied to reports and clips

### Stage 4 - Full scouting enrichment

- merge video findings into player and team reports
- attach supporting clips to claims
- compare film-backed findings with public-data reports and self-scout records

## Architecture rule

Video analysis should enrich existing reports, playbooks, and entities. It should not become a disconnected subsystem with its own incompatible data model.

## Acceptance criteria

- The MVP schema and orchestration model can accept video assets without invasive changes
- Uploads, clips, and findings can attach to existing teams, players, plays, or reports
- Async job execution is planned before film analysis depends on it

## Non-goals

- Full all-22 computer vision coverage at launch
- Real-time sideline ingestion in v1
