import { defineConfig } from 'vite'
import { resolve } from 'path'

const repositoryName = process.env.GITHUB_REPOSITORY?.split('/')[1]

// https://vite.dev/config/

export default defineConfig({
  appType: 'mpa',
  base: process.env.GITHUB_ACTIONS && repositoryName ? `/${repositoryName}/` : '/',
  build: {
    rollupOptions: {
      input: {
        extranet: resolve(__dirname, './src/pages/extranet.html'),
        extranet_doadores: resolve(__dirname, './src/pages/extranet-doadores.html'),
        extranet_voluntarios: resolve(__dirname, './src/pages/extranet-voluntarios.html'),
        extranet_agenda: resolve(__dirname, './src/pages/extranet-agenda.html'),
        extranet_login: resolve(__dirname, './src/pages/extranet-login.html'),
        main: resolve(__dirname, 'index.html'),
        login: resolve(__dirname, './src/pages/login.html'),
        principal: resolve(__dirname, './src/pages/principal.html'),
        documentos: resolve(__dirname, './src/pages/documentos.html'),
        voluntarios: resolve(__dirname, './src/pages/voluntarios.html'),
        meuperfil: resolve(__dirname, './src/pages/meu-perfil.html'),
        informacoes: resolve(__dirname, './src/pages/informacoes.html'),
        eventos: resolve(__dirname, './src/pages/eventos.html'),
      },
    },
  },
})
