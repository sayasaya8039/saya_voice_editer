import { Hono } from 'hono'
import { streamText } from 'hono/streaming'
import OpenAI from 'openai'
import type { AppEnv } from '../env'

export function setupChatApi(app: Hono<AppEnv>) {
    app.post('/api/chat', async (c) => {
        try {
            const { messages } = await c.req.json()
            // Worker binding: `.dev.vars` locally, `wrangler secret put Z_AI_API_KEY` in production.
            // process.env is only a fallback when this file is executed under Node.
            const apiKey =
                c.env.Z_AI_API_KEY ||
                (typeof process !== 'undefined' ? process.env.Z_AI_API_KEY : undefined)

            if (!apiKey) {
                return c.json({ error: 'Missing API Key' }, 500)
            }

            const client = new OpenAI({
                apiKey: apiKey,
                baseURL: 'https://open.bigmodel.cn/api/paas/v4/'
            })

            return streamText(c, async (stream) => {
                const response = await client.chat.completions.create({
                    model: 'glm-4.6',
                    messages: messages,
                    stream: true,
                })

                for await (const chunk of response) {
                    const content = chunk.choices[0]?.delta?.content || ''
                    if (content) {
                        await stream.write(content)
                    }
                }
            })
        } catch (e) {
            console.error('Chat API Error:', e)
            return c.json({ error: 'Chat API Error', details: String(e) }, 500)
        }
    })
}
