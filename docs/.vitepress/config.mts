import { defineConfig } from 'vitepress'

const guides = [
  { key: 'farm', text: '农田', link: '/guide/farm/', icon: 'farm' },
  { key: 'fishing', text: '垂钓', link: '/guide/fishing/', icon: 'fishing' },
  { key: 'cooking', text: '厨房', link: '/guide/cooking/', icon: 'cooking' },
  { key: 'brewing', text: '酿酒', link: '/guide/brewing/', icon: 'brewing' },
  { key: 'workshop', text: '工坊', link: '/guide/workshop/', icon: 'workshop' },
]

const catalogs = [
  { key: 'crops', text: '作物图鉴', link: '/guide/farm/crops/' },
  { key: 'fish', text: '鱼种图鉴', link: '/guide/fishing/fish/' },
  { key: 'dishes', text: '菜品图鉴', link: '/guide/cooking/dishes/' },
  { key: 'brews', text: '酒谱图鉴', link: '/guide/brewing/brews/' },
]

function guideSidebar(current: string) {
  const own = guides.find((g) => g.key === current)!
  const pages: Record<string, { text: string; link: string }[]> = {
    farm: [{ text: '玩法总览', link: '/guide/farm/' }, { text: '作物图鉴', link: '/guide/farm/crops/' }],
    fishing: [{ text: '玩法总览', link: '/guide/fishing/' }, { text: '鱼种图鉴', link: '/guide/fishing/fish/' }],
    cooking: [{ text: '玩法总览', link: '/guide/cooking/' }, { text: '菜品图鉴', link: '/guide/cooking/dishes/' }],
    brewing: [{ text: '玩法总览', link: '/guide/brewing/' }, { text: '酒谱图鉴', link: '/guide/brewing/brews/' }],
    workshop: [{ text: '玩法总览', link: '/guide/workshop/' }],
  }
  return [
    {
      text: `${own.text}指南`,
      items: pages[current],
    },
    {
      text: '其他玩法',
      collapsed: false,
      items: guides.filter((g) => g.key !== current).map((g) => ({ text: g.text, link: g.link })),
    },
  ]
}

export default defineConfig({
  lang: 'zh-CN',
  title: '璃岸 Wiki',
  titleTemplate: false,
  description: '璃岸服务器玩法指南：农田、垂钓、厨房、酿酒与工坊',
  base: '/lian-wiki/',
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/lian-wiki/logo.svg' }],
    ['meta', { name: 'theme-color', content: '#a84636' }],
  ],
  lastUpdated: true,
  themeConfig: {
    logo: '/logo.svg',
    siteTitle: '璃岸 Wiki',
    nav: [
      { text: '首页', link: '/' },
      {
        text: '玩法指南',
        items: guides.map((g) => ({ text: g.text, link: g.link })),
      },
      {
        text: '图鉴',
        items: catalogs,
      },
    ],
    sidebar: {
      '/guide/farm/': guideSidebar('farm'),
      '/guide/fishing/': guideSidebar('fishing'),
      '/guide/cooking/': guideSidebar('cooking'),
      '/guide/brewing/': guideSidebar('brewing'),
      '/guide/workshop/': guideSidebar('workshop'),
    },
    outline: {
      level: [2, 3],
      label: '本页目录',
    },
    search: {
      provider: 'local',
      options: {
        miniSearch: {
          options: {
            tokenize: (text: string) =>
              (text.toLowerCase().match(/[a-z0-9]+|[\u4e00-\u9fff]/g) || []),
          },
          searchOptions: {
            prefix: true,
            fuzzy: 0.2,
            boost: { title: 4, text: 2, titles: 1 },
          },
        },
        translations: {
          button: {
            buttonText: '搜索指南',
            buttonAriaLabel: '搜索指南',
          },
          modal: {
            noResultsText: '没有找到相关内容',
            resetButtonTitle: '清除搜索',
            footer: {
              selectText: '选择',
              navigateText: '切换',
              closeText: '关闭',
            },
          },
        },
      },
    },
    docFooter: {
      prev: '上一篇',
      next: '下一篇',
    },
    darkModeSwitchLabel: '外观',
    sidebarMenuLabel: '目录',
    returnToTopLabel: '回到顶部',
    lastUpdated: {
      text: '最后更新于',
      formatOptions: { dateStyle: 'medium', timeStyle: 'short' },
    },
    footer: {
      message: '璃岸 · Minecraft 26.3 服务器玩法指南',
      copyright: '内容依据服务器当前配置整理，如有调整以游戏内为准',
    },
    socialLinks: [{ icon: 'github', link: 'https://github.com/Soruealstgmous/lian-wiki' }],
  },
})
