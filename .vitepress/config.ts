import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  srcDir: "docs",
  base: "/guwen-jingdian/",
  
  title: "古文经典精讲",
  description: "以「表层价值叙事 vs 底层利害规则」为主线的先秦至宋代典籍精讲",
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: '总目录', link: '/' },
      { text: '横向对比', link: '/classics/08-compare' }
    ],

    sidebar: [
      {
        text: '古文经典精讲',
        items: [
          { text: '总目录', link: '/' },
          { text: '横向对比：道·儒·法', link: '/classics/08-compare' },
          { text: '《道德经》全书精讲', link: '/classics/01-daodejing' },
          { text: '《荀子》全书精讲', link: '/classics/02-xunzi' },
          { text: '《韩非子》全书精讲', link: '/classics/03-hanfeizi' },
          { text: '《史记》精讲', link: '/classics/04-shiji' },
          { text: '《资治通鉴》精讲', link: '/classics/05-zizhitongjian' },
          { text: '《庄子》全书精讲', link: '/classics/06-zhuangzi' },
          { text: '《鬼谷子》全书精讲', link: '/classics/07-guiguzi' },
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/lanceCryp/guwen-jingdian' }
    ]
  }
})
