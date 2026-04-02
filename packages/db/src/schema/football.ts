import {
	index,
	integer,
	jsonb,
	pgEnum,
	pgTable,
	text,
	timestamp,
	uuid,
	varchar,
} from 'drizzle-orm/pg-core'
import { organizations, sports } from './core'

export const unitPhaseEnum = pgEnum('unit_phase', ['offense', 'defense', 'special_teams'])
export const playCategoryEnum = pgEnum('play_category', [
	'run',
	'pass',
	'rpo',
	'play_action',
	'screen',
	'pressure',
	'coverage',
	'kick',
	'punt',
])
export const formationFamilyEnum = pgEnum('formation_family', [
	'gun',
	'under_center',
	'pistol',
	'empty',
	'goal_line',
	'special',
])

export const playbooks = pgTable(
	'playbooks',
	{
		id: uuid('id').defaultRandom().primaryKey(),
		organizationId: uuid('organization_id')
			.notNull()
			.references(() => organizations.id, { onDelete: 'cascade' }),
		sportId: text('sport_id')
			.notNull()
			.references(() => sports.id, { onDelete: 'restrict' }),
		name: varchar('name', { length: 160 }).notNull(),
		description: text('description'),
		createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
		updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
	},
	(table) => [index('playbooks_organization_idx').on(table.organizationId)]
)

export const plays = pgTable(
	'plays',
	{
		id: uuid('id').defaultRandom().primaryKey(),
		playbookId: uuid('playbook_id')
			.notNull()
			.references(() => playbooks.id, { onDelete: 'cascade' }),
		name: varchar('name', { length: 160 }).notNull(),
		slug: varchar('slug', { length: 200 }).notNull().unique(),
		unitPhase: unitPhaseEnum('unit_phase').notNull(),
		category: playCategoryEnum('category').notNull(),
		formationFamily: formationFamilyEnum('formation_family'),
		personnelLabel: varchar('personnel_label', { length: 40 }),
		summary: text('summary'),
		tagsJsonb: jsonb('tags_jsonb').notNull().default([]),
		createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
		updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
	},
	(table) => [index('plays_playbook_idx').on(table.playbookId)]
)

export const playVersions = pgTable(
	'play_versions',
	{
		id: uuid('id').defaultRandom().primaryKey(),
		playId: uuid('play_id')
			.notNull()
			.references(() => plays.id, { onDelete: 'cascade' }),
		versionNumber: integer('version_number').notNull().default(1),
		structuredData: jsonb('structured_data').notNull().default({}),
		diagramSpec: jsonb('diagram_spec').notNull().default({}),
		promptSnapshot: jsonb('prompt_snapshot').notNull().default({}),
		notes: text('notes'),
		createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
	},
	(table) => [index('play_versions_play_idx').on(table.playId)]
)
