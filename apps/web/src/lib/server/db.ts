import { env } from '$env/dynamic/private'
import { createDb } from '@playmaker/db'

const globalForDb = globalThis as typeof globalThis & {
	__playmakerDb?: ReturnType<typeof createDb>
}

function getDatabase() {
	if (!globalForDb.__playmakerDb) {
		const databaseUrl = env.DATABASE_URL || process.env.DATABASE_URL

		if (!databaseUrl) {
			throw new Error('DATABASE_URL is required to create a database client')
		}

		globalForDb.__playmakerDb = createDb(databaseUrl)
	}

	return globalForDb.__playmakerDb
}

export const db = new Proxy({} as ReturnType<typeof createDb>, {
	get(_target, property, receiver) {
		return Reflect.get(getDatabase(), property, receiver)
	},
})
