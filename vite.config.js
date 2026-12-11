import { defineConfig } from 'vite'

const repositoryName = process.env.GITHUB_REPOSITORY_NAME?.split('/')[1]

// https://vite.dev/config/
export default defineConfig({
  base: process.env.GITHUB_ACTIONS && repositoryName ? `/${repositoryName}/` : '/'
})
