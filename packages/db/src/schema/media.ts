import {
	index,
	integer,
	jsonb,
	numeric,
	pgEnum,
	pgTable,
	timestamp,
	uuid,
	varchar,
} from 'drizzle-orm/pg-core'
import { organizations, teams } from './core'
import { plays } from './football'

export const mediaAssetTypeEnum = pgEnum('media_asset_type', [
	'play_diagram',
	'generated_image',
	'uploaded_video',
	'video_clip',
])

export const mediaAssets = pgTable(
	'media_assets',
	{
		id: uuid('id').defaultRandom().primaryKey(),
		organizationId: uuid('organization_id').references(() => organizations.id, {
			onDelete: 'set null',
		}),
		teamId: uuid('team_id').references(() => teams.id, { onDelete: 'set null' }),
		playId: uuid('play_id').references(() => plays.id, { onDelete: 'set null' }),
		assetType: mediaAssetTypeEnum('asset_type').notNull(),
		storageKey: varchar('storage_key', { length: 255 }).notNull().unique(),
		mimeType: varchar('mime_type', { length: 80 }).notNull(),
		url: varchar('url', { length: 255 }),
		metadataJsonb: jsonb('metadata_jsonb').notNull().default({}),
		createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
	},
	(table) => [index('media_assets_organization_idx').on(table.organizationId)]
)

export const videoAssets = pgTable('video_assets', {
	mediaAssetId: uuid('media_asset_id')
		.primaryKey()
		.references(() => mediaAssets.id, { onDelete: 'cascade' }),
	durationSeconds: numeric('duration_seconds', { precision: 10, scale: 2 }),
	frameRate: numeric('frame_rate', { precision: 8, scale: 3 }),
	width: integer('width'),
	height: integer('height'),
	sourceLabel: varchar('source_label', { length: 120 }),
})

export const videoSegments = pgTable(
	'video_segments',
	{
		id: uuid('id').defaultRandom().primaryKey(),
		videoAssetId: uuid('video_asset_id')
			.notNull()
			.references(() => videoAssets.mediaAssetId, { onDelete: 'cascade' }),
		label: varchar('label', { length: 140 }),
		startSeconds: numeric('start_seconds', { precision: 10, scale: 2 }).notNull(),
		endSeconds: numeric('end_seconds', { precision: 10, scale: 2 }).notNull(),
		metadataJsonb: jsonb('metadata_jsonb').notNull().default({}),
		createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
	},
	(table) => [index('video_segments_video_asset_idx').on(table.videoAssetId)]
)
