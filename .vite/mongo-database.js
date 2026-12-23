import { randomUUID } from 'node:crypto'
import { inject } from 'vitest'

process.env.MONGO_URI = inject('mongoUri')
process.env.MONGO_DATABASE = `test-${randomUUID()}`
