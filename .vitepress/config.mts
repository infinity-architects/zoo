import { defineConfig } from 'vitepress'

export default defineConfig({
  base: '/zoo/',
  title: 'ZOO',
  description: '建筑师技术文档',

  head: [
    ['link', { rel: 'icon', type: 'image/jpeg', href: '/zoo/logo.jpg?v=4' }]
  ],

  locales: {
    root: {
      label: '简体中文',
      lang: 'zh-CN',
      link: '/',

      title: 'ZOO',
      description: '建筑师技术文档',

      themeConfig: {
        nav: [
          { text: '首页', link: '/' },
          { text: '示例', link: '/markdown-examples' }
        ],

        sidebar: [
          {
            text: '示例',
            items: [
              { text: 'Markdown 示例', link: '/markdown-examples' },
              { text: 'Runtime API 示例', link: '/api-examples' },
              { text: 'Echarts', link: '/you' },
              { text: 'Race', link: '/fangyuan' },
              { text: 'infinityPPT', link: '/ppt/infinity-ppt' }
            ]
          }
        ],

        socialLinks: [
          { icon: 'github', link: 'https://github.com/infinity-architects/zoo' }
        ],

        footer: {
          message: 'Powered by VitePress.',
          copyright:
            'Copyright © <a href="https://8-infinity.com" target="_blank" rel="noopener noreferrer">Infinity Architects</a>'
        }
      }
    },

    en: {
      label: 'English',
      lang: 'en-US',
      link: '/en/',

      title: 'ZOO',
      description: 'Architect Technical Documentation',

      themeConfig: {
        nav: [
          { text: 'Home', link: '/en/' },
          { text: 'Examples', link: '/en/markdown-examples' }
        ],

        sidebar: [
          {
            text: 'Examples',
            items: [
              { text: 'Markdown Examples', link: '/en/markdown-examples' },
              { text: 'Runtime API Examples', link: '/en/api-examples' },
              { text: 'Echarts', link: '/en/you' },
              { text: 'Race', link: '/en/fangyuan' },
              { text: 'infinityPPT', link: '/en/ppt/infinity-ppt' }
            ]
          }
        ],

        socialLinks: [
          { icon: 'github', link: 'https://github.com/infinity-architects/zoo' }
        ],

        footer: {
          message: 'Powered by VitePress.',
          copyright:
            'Copyright © <a href="https://8-infinity.com" target="_blank" rel="noopener noreferrer">Infinity Architects</a>'
        }
      }
    }
  }
})