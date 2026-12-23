import { readFile } from 'node:fs/promises'
import { MongoDBContainer } from '@testcontainers/mongodb'

// Image lives in a Dockerfile so Dependabot can bump it; Dependabot can't update strings in JS
async function mongoImageFromDockerfile() {
  const dockerfile = await readFile(
    new URL('./mongo/Dockerfile', import.meta.url),
    'utf8'
  )
  return dockerfile.match(/^FROM\s+(\S+)/m)[1]
}

export async function setup(project) {
  const mongo = await new MongoDBContainer(
    await mongoImageFromDockerfile()
  ).start()

  project.provide(
    'mongoUri',
    `${mongo.getConnectionString()}/?directConnection=true`
  )

  return async () => {
    await mongo.stop()
  }
}
