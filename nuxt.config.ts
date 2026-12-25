// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },
  
  modules: [
    '@nuxt/content',
    '@nuxtjs/tailwindcss'
  ],

  css: ['~/assets/css/main.css'],

  app: {
    head: {
      title: 'Vahid Rahimzadeh - Personal Website',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'PhD student at TU Delft researching AI safety and responsible integration' }
      ],
      link: [
        { rel: 'icon', type: 'image/png', href: '/favicon.png' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@600&family=Source+Serif+4:opsz,wght@8..60,500;8..60,600&family=Vazirmatn:wght@400;500&display=swap' },
        { rel: 'stylesheet', href: 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css', crossorigin: 'anonymous' }
      ],
      script: [
        { src: 'https://www.googletagmanager.com/gtag/js?id=G-KDFBE13E98', async: true },
        {
          children: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-KDFBE13E98');
          `,
          type: 'text/javascript'
        }
      ]
    }
  },

  // Static site generation for GitHub Pages
  ssr: true,
  
  // GitHub Pages configuration
  nitro: {
    preset: 'static',
    output: {
      publicDir: 'docs'
    },
    prerender: {
      // /p/upai is a hand-built static site served from public/. It is not a Nuxt
      // route, so the crawler must not try to prerender the links pointing at it.
      ignore: ['/p/upai']
    }
  },

  content: {
    highlight: {
      theme: 'github-dark',
      preload: ['javascript', 'typescript', 'python']
    },
    markdown: {
      toc: {
        depth: 3,
        searchDepth: 3
      }
    }
  }
})
