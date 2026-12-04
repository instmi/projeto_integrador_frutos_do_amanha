import { defineConfig } from 'vite'

const repositoryName = process.env.GITHUB_REPOSITORY_NAME?.split('/')[1]
const base = process.env.GITHUB_ACTIONS && repositoryName ? `/${repositoryName}/` : '/'

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve', base,
  },
})
