import {
	index,
	integer,
	pgEnum,
	pgTable,
	primaryKey,
	text,
	timestamp,
	uuid,
	varchar,
} from 'drizzle-orm/pg-core'
import { user } from './auth'

export const sportFormatEnum = pgEnum('sport_format', ['11_man'])
export const teamTypeEnum = pgEnum('team_type', ['club', 'opponent', 'scout_target'])
export const organizationRoleEnum = pgEnum('organization_role', [
	'owner',
	'coach',
	'analyst',
	'staff',
])

export const sports = pgTable('sports', {
	id: text('id').primaryKey(),
	code: varchar('code', { length: 40 }).notNull(),
	name: varchar('name', { length: 120 }).notNull(),
	format: sportFormatEnum('format').notNull(),
	createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
})

export const organizations = pgTable('organizations', {
	id: uuid('id').defaultRandom().primaryKey(),
	name: varchar('name', { length: 160 }).notNull(),
	slug: varchar('slug', { length: 180 }).notNull().unique(),
	sportId: text('sport_id')
		.notNull()
		.references(() => sports.id, { onDelete: 'restrict' }),
	createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
	updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
})

export const organizationMembers = pgTable(
	'organization_members',
	{
		organizationId: uuid('organization_id')
			.notNull()
			.references(() => organizations.id, { onDelete: 'cascade' }),
		userId: text('user_id')
			.notNull()
			.references(() => user.id, { onDelete: 'cascade' }),
		role: organizationRoleEnum('role').notNull().default('coach'),
		createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
	},
	(table) => [primaryKey({ columns: [table.organizationId, table.userId] })]
)

export const seasons = pgTable('seasons', {
	id: text('id').primaryKey(),
	sportId: text('sport_id')
		.notNull()
		.references(() => sports.id, { onDelete: 'restrict' }),
	label: varchar('label', { length: 80 }).notNull(),
	year: integer('year').notNull(),
	createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
})

export const teams = pgTable(
	'teams',
	{
		id: uuid('id').defaultRandom().primaryKey(),
		organizationId: uuid('organization_id').references(() => organizations.id, {
			onDelete: 'set null',
		}),
		seasonId: text('season_id').references(() => seasons.id, { onDelete: 'set null' }),
		sportId: text('sport_id')
			.notNull()
			.references(() => sports.id, { onDelete: 'restrict' }),
		slug: varchar('slug', { length: 180 }).notNull().unique(),
		name: varchar('name', { length: 160 }).notNull(),
		teamType: teamTypeEnum('team_type').notNull().default('club'),
		locationLabel: varchar('location_label', { length: 160 }),
		conferenceLabel: varchar('conference_label', { length: 120 }),
		createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
		updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
	},
	(table) => [
		index('teams_organization_idx').on(table.organizationId),
		index('teams_season_idx').on(table.seasonId),
	]
)

export const players = pgTable(
	'players',
	{
		id: uuid('id').defaultRandom().primaryKey(),
		teamId: uuid('team_id').references(() => teams.id, { onDelete: 'set null' }),
		fullName: varchar('full_name', { length: 180 }).notNull(),
		slug: varchar('slug', { length: 200 }).notNull().unique(),
		positionLabel: varchar('position_label', { length: 32 }),
		jerseyNumber: varchar('jersey_number', { length: 8 }),
		classYearLabel: varchar('class_year_label', { length: 32 }),
		heightLabel: varchar('height_label', { length: 32 }),
		weightLabel: varchar('weight_label', { length: 32 }),
		hometownLabel: varchar('hometown_label', { length: 120 }),
		createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
		updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
	},
	(table) => [index('players_team_idx').on(table.teamId)]
)
