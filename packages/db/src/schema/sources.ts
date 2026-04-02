import { index, jsonb, pgEnum, pgTable, timestamp, uuid, varchar } from 'drizzle-orm/pg-core'

export const externalSourceKindEnum = pgEnum('external_source_kind', [
	'public_web',
	'stats_feed',
	'video_library',
	'manual_import',
])
export const externalEntityTypeEnum = pgEnum('external_entity_type', [
	'team',
	'player',
	'play',
	'report',
	'game',
])
export const ingestJobTypeEnum = pgEnum('ingest_job_type', ['lookup', 'sync', 'backfill'])
export const ingestJobStatusEnum = pgEnum('ingest_job_status', [
	'queued',
	'running',
	'success',
	'failed',
])

export const externalSources = pgTable('external_sources', {
	id: varchar('id', { length: 64 }).primaryKey(),
	name: varchar('name', { length: 80 }).notNull().unique(),
	kind: externalSourceKindEnum('kind').notNull(),
	baseUrl: varchar('base_url', { length: 255 }),
	createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
})

export const externalSourceItems = pgTable(
	'external_source_items',
	{
		id: uuid('id').defaultRandom().primaryKey(),
		sourceId: varchar('source_id', { length: 64 })
			.notNull()
			.references(() => externalSources.id, { onDelete: 'cascade' }),
		externalId: varchar('external_id', { length: 128 }).notNull(),
		entityType: externalEntityTypeEnum('entity_type').notNull(),
		entityId: uuid('entity_id').notNull(),
		sourceUrl: varchar('source_url', { length: 255 }),
		rawPayloadJsonb: jsonb('raw_payload_jsonb').notNull(),
		lastFetchedAt: timestamp('last_fetched_at', { withTimezone: true }).notNull().defaultNow(),
	},
	(table) => [
		index('external_source_items_source_idx').on(table.sourceId),
		index('external_source_items_entity_idx').on(table.entityType, table.entityId),
	]
)

export const ingestJobs = pgTable(
	'ingest_jobs',
	{
		id: uuid('id').defaultRandom().primaryKey(),
		sourceId: varchar('source_id', { length: 64 }).references(() => externalSources.id, {
			onDelete: 'set null',
		}),
		jobType: ingestJobTypeEnum('job_type').notNull(),
		status: ingestJobStatusEnum('status').notNull().default('queued'),
		startedAt: timestamp('started_at', { withTimezone: true }),
		finishedAt: timestamp('finished_at', { withTimezone: true }),
		errorMessage: varchar('error_message', { length: 255 }),
		metadataJsonb: jsonb('metadata_jsonb').notNull().default({}),
	},
	(table) => [index('ingest_jobs_status_idx').on(table.status)]
)
