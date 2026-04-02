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
import { user } from './auth'
import { organizations, players, teams } from './core'

export const reportTypeEnum = pgEnum('report_type', [
	'team_scouting',
	'player_scouting',
	'opponent_plan',
	'self_scout',
	'tendency_breakdown',
])
export const reportStatusEnum = pgEnum('report_status', ['draft', 'published', 'archived'])
export const confidenceEnum = pgEnum('confidence_level', ['low', 'medium', 'high'])

export const scoutingReports = pgTable(
	'scouting_reports',
	{
		id: uuid('id').defaultRandom().primaryKey(),
		organizationId: uuid('organization_id')
			.notNull()
			.references(() => organizations.id, { onDelete: 'cascade' }),
		createdByUserId: text('created_by_user_id').references(() => user.id, { onDelete: 'set null' }),
		teamId: uuid('team_id').references(() => teams.id, { onDelete: 'set null' }),
		opponentTeamId: uuid('opponent_team_id').references(() => teams.id, { onDelete: 'set null' }),
		playerId: uuid('player_id').references(() => players.id, { onDelete: 'set null' }),
		reportType: reportTypeEnum('report_type').notNull(),
		status: reportStatusEnum('status').notNull().default('draft'),
		confidence: confidenceEnum('confidence').notNull().default('medium'),
		title: varchar('title', { length: 200 }).notNull(),
		executiveSummary: text('executive_summary'),
		structuredData: jsonb('structured_data').notNull().default({}),
		createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
		updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
	},
	(table) => [
		index('scouting_reports_organization_idx').on(table.organizationId),
		index('scouting_reports_team_idx').on(table.teamId),
		index('scouting_reports_player_idx').on(table.playerId),
	]
)

export const reportSections = pgTable(
	'report_sections',
	{
		id: uuid('id').defaultRandom().primaryKey(),
		reportId: uuid('report_id')
			.notNull()
			.references(() => scoutingReports.id, { onDelete: 'cascade' }),
		heading: varchar('heading', { length: 140 }).notNull(),
		body: text('body').notNull(),
		citationsJsonb: jsonb('citations_jsonb').notNull().default([]),
		sortOrder: integer('sort_order').notNull().default(0),
		createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
	},
	(table) => [index('report_sections_report_idx').on(table.reportId)]
)
