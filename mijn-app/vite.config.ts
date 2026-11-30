import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import { defineConfig, loadEnv, type ProxyOptions } from 'vite'
import tailwindcss from '@tailwindcss/vite'

const base = '/buroogjes-boeken/'
const apiPrefix = `${base}api`

const collectionPath = `${apiPrefix}/(books|authors|genres)`
const routeEnd = '([?].*)?$'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', 'B302_')

  function allowMethods(...methods: string[]): ProxyOptions {
    return {
      target: 'https://api.training.acc.theburo.nl',
      changeOrigin: true,
      rewrite: (path) => path.slice(apiPrefix.length),
      headers: {
        Accept: 'application/json',
        'X-Api-Secret': env.B302_API_SECRET,
        'X-Sandbox': env.B302_SANDBOX,
      },
      bypass(req) {
        if (methods.includes(req.method ?? '')) return undefined
        return false
      },
    }
  }

  return {
    base,
    plugins: [
      react(),
      babel({ presets: [reactCompilerPreset()] }),
      tailwindcss(),
    ],
    server: {
      proxy: {
        [`^${collectionPath}${routeEnd}`]: allowMethods('GET', 'POST'),
        [`^${collectionPath}/[0-9]+${routeEnd}`]: allowMethods('GET', 'PUT', 'DELETE'),
        [`^${apiPrefix}/auth/(login|logout)${routeEnd}`]: allowMethods('POST'),
      },
    },
  }
})