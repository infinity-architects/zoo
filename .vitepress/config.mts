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
              { text: 'infinityPPT', link: '/ppt/infinity-ppt' },
              { text: 'Race', link: '/fangyuan' },
              { text: 'Markdown Examples', link: '/markdown-examples' },
              { text: 'Runtime API Examples', link: '/api-examples' },
              { text: 'Echarts', link: '/you' }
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
              { text: 'infinityPPT', link: '/en/ppt/infinity-ppt' },
              { text: 'Race', link: '/en/fangyuan' },
              { text: 'Markdown Examples', link: '/en/markdown-examples' },
              { text: 'Runtime API Examples', link: '/en/api-examples' },
              { text: 'Echarts', link: '/en/you' }
              
              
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