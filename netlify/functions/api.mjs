import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const seedData = require('../../src/jsondata/appdata.json')

const store = {
  products: structuredClone(seedData.products || []),
  users: structuredClone(seedData.users || []),
  carts: structuredClone(seedData.carts || []),
}

const getNextId = (items) => {
  const maxId = items.reduce((max, item) => {
    const numericId = Number(item.id)
    return Number.isFinite(numericId) ? Math.max(max, numericId) : max
  }, 0)
  return maxId + 1
}

export default async (req) => {
  const url = new URL(req.url)
  const subpath = url.pathname
    .replace(/^\/(\.netlify\/functions\/api|api)/, '')
    .replace(/\/+$/, '')

  const segments = subpath.split('/').filter(Boolean)
  const resource = segments[0]
  const idParam = segments[1]

  if (!resource || !['products', 'users', 'carts'].includes(resource)) {
    return Response.json({ error: 'Resource not found' }, { status: 404 })
  }

  const collection = store[resource]

  if (req.method === 'GET') {
    if (!idParam) {
      return Response.json(collection)
    }
    const item = collection.find((entry) => String(entry.id) === String(idParam))
    if (!item) {
      return Response.json({ error: 'Item not found' }, { status: 404 })
    }
    return Response.json(item)
  }

  if (req.method === 'POST' && !idParam) {
    try {
      const payload = await req.json()
      const created = {
        ...payload,
        id: payload.id ?? getNextId(collection),
      }
      collection.push(created)
      return Response.json(created, { status: 201 })
    } catch {
      return Response.json({ error: 'Invalid JSON body' }, { status: 400 })
    }
  }

  if (req.method === 'DELETE' && idParam) {
    const index = collection.findIndex((entry) => String(entry.id) === String(idParam))
    if (index === -1) {
      return Response.json({ error: 'Item not found' }, { status: 404 })
    }
    const [removed] = collection.splice(index, 1)
    return Response.json(removed)
  }

  return Response.json({ error: 'Method not allowed' }, { status: 405 })
}
