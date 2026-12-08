import { createServer } from 'node:http'

const property = {
  id: 'p-1',
  title: 'Stub Villa',
  slug: 'stub-villa',
  location: 'Stub City',
  lat: 10,
  lng: 20,
  price: 1000000,
  price_suffix: '',
  beds: 3,
  baths: 2,
  area: 1500,
  images: ['/file.svg'],
  tag: 'Exclusive',
  is_featured: false,
  status: 'For Sale',
  created_at: '2026-01-01T00:00:00Z',
}

const server = createServer((req, res) => {
  const wantsObject = String(req.headers.accept).includes('vnd.pgrst.object')
  res.setHeader('Content-Type', 'application/json')
  res.setHeader('Content-Range', '0-0/20')
  res.end(JSON.stringify(wantsObject ? property : [property]))
})

server.listen(Number(process.env.STUB_PORT ?? 4010), '127.0.0.1')
