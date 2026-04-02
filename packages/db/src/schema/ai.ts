import { index, jsonb, pgEnum, pgTable, text, timestamp, uuid, varchar } from 'drizzle-orm/pg-core'
import { user } from './auth'
import { organizations } from './core'

export const aiProviderRouteEnum = pgEnum('ai_provider_route', ['ollama_local', 'gateway_gemini'])
export const analysisJobTypeEnum = pgEnum('analysis_job_type', [
	'game_plan',
	'play_generation',
	'scouting_report',
	'diagram_prompt',
	'video_analysis',
])
export const analysisJobStatusEnum = pgEnum('analysis_job_status', [
	'queued',
	'running',
	'succeeded',
	'failed',
	'cancelled',
])
export const generatedArtifactTypeEnum = pgEnum('generated_artifact_type', [
	'game_plan',
	'play_concept',
	'play_diagram',
	'scouting_report',
	'video_report',
])

export const analysisJobs = pgTable(
	'analysis_jobs',
	{
		id: uuid('id').defaultRandom().primaryKey(),
		organizationId: uuid('organization_id').references(() => organizations.id, {
			onDelete: 'set null',
		}),
		createdByUserId: text('created_by_user_id').references(() => user.id, { onDelete: 'set null' }),
		jobType: analysisJobTypeEnum('job_type').notNull(),
		status: analysisJobStatusEnum('status').notNull().default('queued'),
		providerRoute: aiProviderRouteEnum('provider_route').notNull(),
		model: varchar('model', { length: 160 }).notNull(),
		inputJsonb: jsonb('input_jsonb').notNull().default({}),
		outputJsonb: jsonb('output_jsonb').notNull().default({}),
		requestMetadata: jsonb('request_metadata').notNull().default({}),
		responseMetadata: jsonb('response_metadata').notNull().default({}),
		errorMessage: text('error_message'),
		startedAt: timestamp('started_at', { withTimezone: true }),
		completedAt: timestamp('completed_at', { withTimezone: true }),
		createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
		updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
	},
	(table) => [
		index('analysis_jobs_organization_idx').on(table.organizationId),
		index('analysis_jobs_status_idx').on(table.status),
	]
)

export const generatedArtifacts = pgTable(
	'generated_artifacts',
	{
		id: uuid('id').defaultRandom().primaryKey(),
		jobId: uuid('job_id')
			.notNull()
			.references(() => analysisJobs.id, { onDelete: 'cascade' }),
		artifactType: generatedArtifactTypeEnum('artifact_type').notNull(),
		title: varchar('title', { length: 200 }).notNull(),
		mimeType: varchar('mime_type', { length: 80 }),
		storageKey: text('storage_key'),
		payloadJsonb: jsonb('payload_jsonb').notNull().default({}),
		createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
	},
	(table) => [index('generated_artifacts_job_idx').on(table.jobId)]
)
