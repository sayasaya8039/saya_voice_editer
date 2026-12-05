import { Hono } from 'hono'
import { html } from './html'
import { setupTranscribeApi } from './api/transcribe'
import { setupChatApi } from './api/chat'
import type { AppEnv } from './env'


const app = new Hono<AppEnv>()

app.get('/', (c) => {
  return c.html(html)
})



setupTranscribeApi(app)
setupChatApi(app)

export default app
