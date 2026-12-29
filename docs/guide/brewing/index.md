---
title: 酿酒指南
description: 璃岸酿酒玩法：煮沸、装瓶、蒸馏、陈酿四步，木桶陈酿、酒品品质与醉酒机制
---

<GuideHero
  tone="brewing"
  icon="brewing"
  kicker="BREWING GUIDE"
  title="酿酒指南"
  subtitle="煮沸、蒸馏、陈酿——把种出来的四季作物，酿成一坛有年份、有风味、有脾气的特酿。"
  tags="四步酿酒,木桶陈酿,品质三档,醉酒与解酒"
  :links="[
    { text: '查看酒谱图鉴', href: '/guide/brewing/brews/', primary: true },
    { text: '去种田备料', href: '/guide/farm/' }
  ]"
/>

<p class="doc-lead">酿酒是璃岸最有耐心的玩法：同一种作物，煮沸时间、蒸馏次数、木桶材质与陈酿年份不同，得到的酒与品质都会不一样。</p>

## 四步酿酒

<div class="step-flow tone-brewing">
  <div class="step"><strong>煮沸</strong><span>炼药锅装满水，下方点火；手持原料右键投入，等待煮沸时间</span></div>
  <div class="step"><strong>装瓶</strong><span>煮沸完成后，用玻璃瓶右键炼药锅取出</span></div>
  <div class="step"><strong>蒸馏</strong><span>需要蒸馏的酒：酿造台下方放烈焰粉加热，把酒瓶放进酿造台蒸馏对应次数</span></div>
  <div class="step"><strong>陈酿</strong><span>木桶旁立木牌写 <code>barrel</code>，右键木牌打开酒桶存酒陈酿</span></div>
</div>

::: tip 煮沸进度
炼药锅煮沸时会有粒子提示进度；蒸馏次数不够会让酒变成「失败品」。陈酿完成后取出即可饮用，多余的酒可输入 <code>/sell</code> 一键出售。
:::

## 木桶陈酿

| 规则 | 说明 |
| --- | --- |
| 陈酿时间 | 以「年」为单位，每年约 5 分钟 |
| 木牌识别 | 木牌上必须写有 <code>barrel</code>（或英文 <code>barrel</code>），右键木牌打开酒桶 |
| 木桶容量 | 一个木桶最多存放 6 瓶酒 |
| 材质影响 | 白桦 / 橡木 / 云杉 / 深色橡木 / 绯红 / 诡异等不同木桶会影响酒的风味与品质 |
| 原版木桶 | 也能陈酿（视为橡木桶） |

::: warning 木桶放安全的地方
酒桶最好圈进领地里，免得辛苦酿的酒被人顺手牵羊。
:::

## 酒的品质

每瓶酒分为 **劣质 / 普通 / 上品** 三档，例如：浑浊米酒 / 米酒 / 醇香米酒。

- 原料用量、煮沸时间、蒸馏次数越精准，品质越高。
- 陈酿所用的木桶材质与配方匹配，也会提升品质。
- 品质越好，<code>/sell</code> 收购价越高（约 0.75× / 1.0× / 1.35×）。
- 高品质的酒效果更好；品质差的酒可能带有负面效果。多款特酿的具体效果可在 <a href="/lian-wiki/guide/brewing/brews/">酒谱图鉴</a> 查看。

## 醉酒与解酒

<div class="feature-grid tone-brewing">
  <div class="feature-card">
    <div class="feature-card__head"><span class="dot"></span>醉酒表现</div>
    <p>酒精度越高越容易醉：微醺时屏幕会轻微晃动、走路摇晃；醉得太厉害会呕吐、昏睡。</p>
  </div>
  <div class="feature-card">
    <div class="feature-card__head"><span class="dot"></span>解酒方法</div>
    <p>吃 <strong>面包</strong> 或喝 <strong>牛奶</strong> 可以解酒；醉酒后使用 <code>/home</code> 会在家里醒来。</p>
  </div>
  <div class="feature-card">
    <div class="feature-card__head"><span class="dot"></span>特色酒效</div>
    <p>不同酒有不同效果：米酒温润、桂花酿轻快、青梅酒稳妥、女儿红厚重……海风青酿、可可利口酒等还有特殊效果。</p>
  </div>
  <div class="feature-card">
    <div class="feature-card__head"><span class="dot"></span>配酒小贴士</div>
    <p>不要在岩浆边、悬崖上喝烈酒；重要探险前点到为止，微醺即可。</p>
  </div>
</div>

## 原料从哪里来

<div class="feature-grid cols-3 tone-brewing">
  <div class="feature-card">
    <div class="feature-card__head"><span class="dot"></span>种田作物</div>
    <p>玉米、红薯、菠萝、火龙果、辣椒、草莓、葡萄等都在自己的田里，详见 <a href="/lian-wiki/guide/farm/crops/">作物图鉴</a>。</p>
  </div>
  <div class="feature-card">
    <div class="feature-card__head"><span class="dot"></span>加工原料</div>
    <p>酒曲、玉米糖浆等由作物合成；黄金番茄是番茄的特殊变种。</p>
  </div>
  <div class="feature-card">
    <div class="feature-card__head"><span class="dot"></span>海盐与鳞片</div>
    <p>钓鱼或资源服怪物掉落，用于海风青酿等特殊酒款。</p>
  </div>
  <div class="feature-card">
    <div class="feature-card__head"><span class="dot"></span>资源服特产</div>
    <p>深蓝浮游珠来自深蓝浮灵，哥布林的獠牙来自哥布林，用于特定特酿。</p>
  </div>
  <div class="feature-card">
    <div class="feature-card__head"><span class="dot"></span>菌类作物</div>
    <p>绯红栓菌、诡异发光菌等菌类作物可以种，也能入酒。</p>
  </div>
  <div class="feature-card">
    <div class="feature-card__head"><span class="dot"></span>完整图鉴</div>
    <p>全部特酿的配方、木桶要求、效果与口感见 <a href="/lian-wiki/guide/brewing/brews/">酒谱图鉴</a>，游戏内可输入 <code>/brewbook</code> 查看。</p>
  </div>
</div>

## 卖酒与装饰

- 酿好的酒可以卖给其他玩家，或输入 <code>/sell</code> 出售；在玩家商店开店也能把好酒卖出高价。
- 多余或低品质的酒可以当作练习，熟练之后再挑战高年份、高难度酒谱。
- 抽奖还能抽到 **酒坛摆件** 与 **酒桶摆件**，拿去装饰酒馆正合适。
- 酿酒相关标签（酿酒师 / 酒仙等）可在标签商店解锁，输入 <code>/tags</code> 查看。
- 完整收集进度见游戏内 <code>/lianjournal</code> 风物志。

## 继续探索

<div class="feature-grid tone-brewing">
  <a class="feature-card" href="/lian-wiki/guide/brewing/brews/">
    <div class="feature-card__head"><span class="dot"></span>酒谱图鉴</div>
    <p>41 款特酿的原料、煮沸时间、蒸馏次数、木桶陈酿、酒精度与效果一览。</p>
  </a>
  <a class="feature-card" href="/lian-wiki/guide/cooking/">
    <div class="feature-card__head"><span class="dot"></span>下酒菜</div>
    <p>好酒配好菜，去厨房指南找几道下酒菜。</p>
  </a>
</div>
