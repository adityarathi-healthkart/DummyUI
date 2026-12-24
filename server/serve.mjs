import express from 'express'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const distPath = resolve(__dirname, '../dist')

export function serveStatic(app) {
  app.use(express.static(distPath))

  app.get('{*path}', (_req, res) => {
    res.sendFile(resolve(distPath, 'index.html'))
  })
}
