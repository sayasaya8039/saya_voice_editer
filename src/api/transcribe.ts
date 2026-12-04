import { Hono } from 'hono'
import type { AppEnv } from '../env'

export function setupTranscribeApi(app: Hono<AppEnv>) {
    app.post('/api/transcribe', async (c) => {
        const authHeader = c.req.header('Authorization')
        if (!authHeader) {
            return c.json({ error: 'Missing Authorization header' }, 401)
        }

        const body = await c.req.parseBody()
        const file = body['file']

        if (!(file instanceof File)) {
            return c.json({ error: 'Invalid file' }, 400)
        }

        const formData = new FormData()
        formData.append('file', file)
        formData.append('model', 'whisper-large-v3')
        formData.append('response_format', 'json')
        formData.append('language', 'ja')
        formData.append('prompt', 'This is input for a Word-style document editor. Return plain Japanese sentences without Markdown, code, or formatting symbols.')

        try {
            const response = await fetch('https://api.groq.com/openai/v1/audio/transcriptions', {
                method: 'POST',
                headers: {
                    'Authorization': authHeader
                },
                body: formData
            })

            if (!response.ok) {
                const errorText = await response.text()
                console.error('Groq API Error:', errorText)
                return c.json({ error: 'Groq API Error', details: errorText }, response.status as any)
            }

            const data = await response.json()
            return c.json(data)
        } catch (e) {
            console.error('Proxy Error:', e)
            return c.json({ error: 'Proxy Error', details: String(e) }, 500)
        }
    })
}
