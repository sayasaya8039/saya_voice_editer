/** Worker bindings. Secrets are set locally in .dev.vars and in production with `wrangler secret put`. */
export type AppEnv = {
    Bindings: {
        Z_AI_API_KEY: string
    }
}
