import express from 'express'
import { createProxyMiddleware } from 'http-proxy-middleware'
import { serveStatic } from './serve.mjs'
import { readServerProps } from './loadEnv.mjs'

export function startServer() {
  const { port, apiPrefix, backendApiUrl } = readServerProps()
  const app = express()

  app.use((req, res, next) => {
    const origin = req.headers.origin
    if (origin) {
      res.setHeader('Access-Control-Allow-Origin', origin)
    }
    res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,PATCH,DELETE,OPTIONS')
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type,Accept')
    if (req.method === 'OPTIONS') {
      return res.sendStatus(204)
    }
    return next()
  })

  app.get('/health', (_req, res) => {
    res.json({ status: 'ok' })
  })

  app.use(
    createProxyMiddleware({
      pathFilter: apiPrefix,
      target: backendApiUrl,
      changeOrigin: true,
    }),
  )

  if (process.env.NODE_ENV === 'production') {
    serveStatic(app)
  }

  app.listen(port, () => {
    console.log(`dummy-ui listening on port ${port}, proxy ${apiPrefix} -> ${backendApiUrl}`)
  })
}
