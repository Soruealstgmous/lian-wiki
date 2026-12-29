<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'
import GuideIcon from './GuideIcon.vue'
import crops from '../../data/crops.json'
import fish from '../../data/fish.json'
import dishes from '../../data/dishes.json'
import brews from '../../data/brews.json'

const counts = {
  crops: crops.length,
  fish: fish.length,
  dishes: dishes.length,
  brews: brews.length,
}

const stats = computed(() => [
  { value: '5', unit: '大', label: '生活玩法' },
  { value: String(counts.crops), unit: '种', label: '可种作物' },
  { value: String(counts.fish), unit: '种', label: '水域鱼类' },
  { value: String(counts.dishes), unit: '道', label: '森罗菜品' },
  { value: String(counts.brews), unit: '款', label: '自酿特酒' },
])

const guides = [
  {
    key: 'farm',
    title: '农田',
    sub: '种田指南',
    desc: '从一粒种子到满仓收成：翻土、播种、浇水、四季轮作与农具设施。',
    tags: ['四步上手', '四季轮作', '农具设施'],
    foot: `${counts.crops} 种作物图鉴`,
    href: withBase('/guide/farm/'),
  },
  {
    key: 'fishing',
    title: '垂钓',
    sub: '垂钓指南',
    desc: '抛竿、咬钩、小游戏与鱼市：不同水域藏着各自独有的鱼种。',
    tags: ['鱼竿鱼饵', '垂钓小游戏', '鱼市售卖'],
    foot: `${counts.fish} 种鱼图鉴`,
    href: withBase('/guide/fishing/'),
  },
  {
    key: 'cooking',
    title: '厨房',
    sub: '厨房指南',
    desc: '把自家种的菜与钓到的鱼端上餐桌，森罗厨具与上百道料理等你开火。',
    tags: ['厨具一览', '精准与模糊', '完美料理'],
    foot: `${counts.dishes} 道菜品图鉴`,
    href: withBase('/guide/cooking/'),
  },
  {
    key: 'brewing',
    title: '酿酒',
    sub: '酿酒指南',
    desc: '煮沸、蒸馏、陈酿：用四季作物酿出属于自己的那一坛好酒。',
    tags: ['四步酿酒', '木桶陈酿', '品质酒效'],
    foot: `${counts.brews} 款酒谱图鉴`,
    href: withBase('/guide/brewing/'),
  },
  {
    key: 'workshop',
    title: '工坊',
    sub: '工坊指南',
    desc: '木材、金属与守护装备，再到一屋子的家具——把材料变成家园。',
    tags: ['木系建材', '金属装备', '家具配方'],
    foot: '材料与配方一览',
    href: withBase('/guide/workshop/'),
  },
]
</script>

<template>
  <div class="lp">
    <section class="lp-hero">
      <div class="lp-hero__inner">
        <div class="lp-hero__copy">
          <p class="lp-eyebrow">
            <span class="lp-eyebrow__seal">岸</span>
            璃岸 · 玩家手册
          </p>
          <h1>
            把田园与烟火
            <em>写进方块的四季</em>
          </h1>
          <p class="lp-lead">
            从第一粒种子到一杯陈酿，从河畔垂钓到工坊锻造。这里把璃岸的生活玩法整理成一份随时可翻的手册：先看流程，再查图鉴。
          </p>
          <div class="lp-actions">
            <a class="lp-btn lp-btn--primary" :href="withBase('/guide/farm/')">
              从农田开始
              <span aria-hidden="true">→</span>
            </a>
            <a class="lp-btn" href="#guides">浏览全部玩法</a>
          </div>
          <div class="lp-stats">
            <div v-for="s in stats" :key="s.label" class="lp-stat">
              <span class="lp-stat__num">{{ s.value }}<small>{{ s.unit }}</small></span>
              <span class="lp-stat__label">{{ s.label }}</span>
            </div>
          </div>
        </div>

        <div class="lp-art" aria-hidden="true">
          <div class="lp-art__frame">
            <svg viewBox="0 0 420 360" class="lp-art__svg">
              <defs>
                <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stop-color="#f7e7cc" />
                  <stop offset="0.62" stop-color="#f4d8b8" />
                  <stop offset="1" stop-color="#e9c39d" />
                </linearGradient>
                <linearGradient id="hillFar" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stop-color="#a8b9a0" />
                  <stop offset="1" stop-color="#7f9a82" />
                </linearGradient>
                <linearGradient id="hillMid" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stop-color="#6f9379" />
                  <stop offset="1" stop-color="#4f755f" />
                </linearGradient>
                <linearGradient id="field" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stop-color="#e2c37e" />
                  <stop offset="1" stop-color="#c79d53" />
                </linearGradient>
                <linearGradient id="river" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stop-color="#cfe3d6" />
                  <stop offset="1" stop-color="#8db6b0" />
                </linearGradient>
              </defs>
              <rect width="420" height="360" rx="24" fill="url(#sky)" />
              <circle cx="308" cy="92" r="44" fill="#e8a45d" opacity=".22" />
              <circle cx="308" cy="92" r="30" fill="#d98a4b" opacity=".9" />
              <path d="M0 214c64-50 120-64 190-44 58 17 102 14 152-8 30-13 58-18 78-12v210H0Z" fill="url(#hillFar)" />
              <path d="M0 252c72-38 148-42 214-16 62 25 132 24 206-12v136H0Z" fill="url(#hillMid)" />
              <path d="M0 302c86-30 176-34 262-10 60 17 112 16 158-2v70H0Z" fill="url(#field)" />
              <path d="M-10 336c92-28 186-32 274-12 62 14 110 16 166 2v34H-10Z" fill="#b98d47" />
              <path d="M0 268c96-24 176-22 250 2 52 17 108 20 170 2v34c-70 20-138 18-200-2-68-22-140-20-220 6Z" fill="url(#river)" opacity=".9" />
              <g stroke="#f6e6c4" stroke-width="2" stroke-linecap="round" opacity=".7">
                <path d="M38 289c28-7 52-7 78 0" />
                <path d="M250 300c30 7 58 8 86 2" />
                <path d="M330 279c16 4 32 4 48 0" />
              </g>
              <g stroke="#8f6a35" stroke-width="1.4" opacity=".45" stroke-linecap="round">
                <path d="M34 328c38-10 74-10 112-2" />
                <path d="M174 320c44-4 88-2 130 8" />
                <path d="M310 336c20 2 40 2 58-2" />
              </g>
              <!-- 小屋 -->
              <g transform="translate(76 196)">
                <path d="M-8 26 36 2l44 24-8 6H0Z" fill="#9b3d32" />
                <path d="M4 30h64v30H4Z" fill="#f3e4c8" />
                <rect x="26" y="40" width="16" height="20" rx="2" fill="#7c4b35" />
                <rect x="48" y="38" width="12" height="10" rx="2" fill="#e9b964" />
              </g>
              <!-- 麦穗 -->
              <g stroke="#8d6a2f" stroke-width="1.8" stroke-linecap="round" fill="none">
                <path d="M300 330v-44" />
                <path d="M300 300c-8-4-12-10-12-18 8 2 11 8 12 18Z" fill="#d9b25f" stroke="none" />
                <path d="M300 306c8-4 12-10 12-18-8 2-11 8-12 18Z" fill="#d9b25f" stroke="none" />
                <path d="M300 318c-8-4-12-10-12-18 8 2 11 8 12 18Z" fill="#d9b25f" stroke="none" />
                <path d="M300 322c8-4 12-10 12-18-8 2-11 8-12 18Z" fill="#d9b25f" stroke="none" />
              </g>
              <!-- 飞鸟 -->
              <g stroke="#7a5638" stroke-width="1.5" fill="none" stroke-linecap="round" opacity=".65">
                <path d="M122 92c5-5 9-5 13 0 4-5 8-5 12 0" />
                <path d="M166 70c4-4 7-4 10 0 3-4 6-4 9 0" />
              </g>
              <!-- 印章 -->
              <g transform="translate(30 282)">
                <rect width="52" height="52" rx="10" fill="#a84536" opacity=".92" />
                <rect x="4" y="4" width="44" height="44" rx="7" fill="none" stroke="#f8e9cf" stroke-width="1.5" opacity=".85" />
                <text x="26" y="35" text-anchor="middle" font-family="'Songti SC','STSong','SimSun',serif" font-size="25" font-weight="700" fill="#fff5df">岸</text>
              </g>
            </svg>
          </div>
          <div class="lp-art__chip lp-art__chip--a">
            <span class="lp-art__dot"></span>
            四季轮作 · 春耕秋收
          </div>
          <div class="lp-art__chip lp-art__chip--b">
            <GuideIcon name="brewing" />
            {{ counts.brews }} 款酒谱已收录
          </div>
        </div>
      </div>
    </section>

    <section id="guides" class="lp-section">
      <header class="lp-section__head">
        <span class="lp-kicker">GUIDES</span>
        <h2>选择你想了解的玩法</h2>
        <p>每篇指南都分成「玩法总览」与「图鉴」：先看流程和要点，再查具体数据。</p>
      </header>
      <div class="lp-guides">
        <a
          v-for="(g, i) in guides"
          :key="g.key"
          class="lp-guide"
          :class="[`lp-guide--${g.key}`, i === 4 ? 'lp-guide--wide' : '']"
          :href="g.href"
        >
          <div class="lp-guide__top">
            <span class="lp-guide__icon"><GuideIcon :name="g.key" /></span>
            <span class="lp-guide__arrow" aria-hidden="true">↗</span>
          </div>
          <p class="lp-guide__sub">{{ g.sub }}</p>
          <h3>{{ g.title }}</h3>
          <p class="lp-guide__desc">{{ g.desc }}</p>
          <div class="lp-guide__tags">
            <span v-for="t in g.tags" :key="t">{{ t }}</span>
          </div>
          <div class="lp-guide__foot">
            <span>{{ g.foot }}</span>
            <span>查看指南</span>
          </div>
        </a>
      </div>
    </section>

    <section class="lp-section lp-values">
      <div class="lp-value">
        <span class="lp-value__no">01</span>
        <h3>先看速览</h3>
        <p>每篇开头是一图流式的步骤与要点卡片，几分钟弄懂怎么玩、去哪里。</p>
      </div>
      <div class="lp-value">
        <span class="lp-value__no">02</span>
        <h3>再查图鉴</h3>
        <p>作物、鱼种、菜品、酒谱都支持搜索与筛选，按需查找，不必翻箱倒柜。</p>
      </div>
      <div class="lp-value">
        <span class="lp-value__no">03</span>
        <h3>游戏内直达</h3>
        <p>在服务器生活菜单里点击对应按钮，即可打开这里查看完整教程。</p>
      </div>
    </section>
  </div>
</template>
