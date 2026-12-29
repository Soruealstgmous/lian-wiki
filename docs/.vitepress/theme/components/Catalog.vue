<script setup lang="ts">
import { computed, ref } from 'vue'
import cropsData from '../../data/crops.json'
import fishData from '../../data/fish.json'
import dishesData from '../../data/dishes.json'
import brewsData from '../../data/brews.json'

type Ingredient = { name: string; count?: number }

const props = defineProps<{ kind: 'crops' | 'fish' | 'dishes' | 'brews' }>()

const crops = cropsData as any[]
const fish = fishData as any[]
const dishes = dishesData as any[]
const brews = brewsData as any[]

const query = ref('')
const active = ref<Record<string, string>>({})

function toggle(key: string, value: string) {
  active.value = { ...active.value, [key]: active.value[key] === value ? '' : value }
}

function isOn(key: string, value: string) {
  return active.value[key] === value
}

function reset() {
  query.value = ''
  active.value = {}
}

const kw = computed(() => query.value.trim().toLowerCase())

function hit(fields: unknown[]) {
  if (!kw.value) return true
  return fields.some((f) => String(f ?? '').toLowerCase().includes(kw.value))
}

function uniq(arr: unknown[]) {
  return Array.from(new Set(arr.filter((x) => x !== null && x !== undefined && x !== '')))
}

function seasonsOf(item: any): string[] {
  if (Array.isArray(item.seasons) && item.seasons.length) return item.seasons
  return ['四季']
}

function eachIngredient(list: Ingredient[] | undefined) {
  return (list || []).map((i) => `${i.name}${i.count && i.count > 1 ? ` ×${i.count}` : ''}`)
}

/* ---------- 作物 ---------- */
const cropCats = computed(() => uniq(crops.map((c) => c.category)))
const cropSeasons = computed(() =>
  uniq(crops.flatMap((c) => seasonsOf(c))).sort((a, b) => {
    const order = ['春', '夏', '秋', '冬', '四季']
    return order.indexOf(a) - order.indexOf(b)
  })
)
const filteredCrops = computed(() =>
  crops.filter((c) => {
    if (active.value.category && c.category !== active.value.category) return false
    if (active.value.season && !seasonsOf(c).includes(active.value.season)) return false
    return hit([c.name, c.category, c.seed_name, c.description, ...seasonsOf(c)])
  })
)

/* ---------- 鱼 ---------- */
const fishWaters = computed(() => uniq(fish.map((f) => f.water)))
const fishRarities = computed(() => {
  const rank = ['普通', '罕见', '稀有', '传说']
  return uniq(fish.map((f) => f.rarity)).sort((a, b) => rank.indexOf(a as string) - rank.indexOf(b as string))
})
const filteredFish = computed(() =>
  fish.filter((f) => {
    if (active.value.water && f.water !== active.value.water) return false
    if (active.value.rarity && f.rarity !== active.value.rarity) return false
    return hit([f.name, f.water, f.rarity, f.description, ...(f.conditions || [])])
  })
)
const rarityRank: Record<string, string> = {
  普通: 'common',
  罕见: 'uncommon',
  稀有: 'rare',
  传说: 'legendary',
}
function rarityClass(r: string) {
  return `rar-${rarityRank[r] || 'common'}`
}
function sizeText(f: any) {
  if (f.size_min == null || f.size_max == null) return '—'
  return `${f.size_min}–${f.size_max} cm`
}

function dishCookware(d: any) {
  return d.cookware && d.cookware !== '未知' ? d.cookware : ''
}

function barrelText(b: string | null | undefined) {
  if (!b) return '任意木桶'
  if (b === '任意' || b.includes('任意')) return '任意木桶'
  return b.endsWith('木') ? `${b}桶` : `${b}木桶`
}

/* ---------- 菜品 ---------- */
const dishCookwares = computed(() => uniq(dishes.map((d) => dishCookware(d)).filter((c) => c !== '')))
const dishCats = computed(() => uniq(dishes.map((d) => d.category)))
const filteredDishes = computed(() =>
  dishes.filter((d) => {
    if (active.value.cookware && dishCookware(d) !== active.value.cookware) return false
    if (active.value.dishcat && d.category !== active.value.dishcat) return false
    return hit([d.name, d.cookware, d.category, d.description, d.effect, ...(d.ingredients || []).map((i: any) => i.name)])
  })
)

/* ---------- 酒 ---------- */
const brewBarrels = computed(() => uniq(brews.map((b) => barrelText(b.barrel))))
const filteredBrews = computed(() =>
  brews.filter((b) => {
    if (active.value.barrel && barrelText(b.barrel) !== active.value.barrel) return false
    if (active.value.distill === '免蒸馏' && Number(b.distill_runs || 0) > 0) return false
    if (active.value.distill === '需蒸馏' && Number(b.distill_runs || 0) <= 0) return false
    return hit([b.name, b.barrel, b.description, ...(b.qualities || []), ...(b.effects || []), ...(b.ingredients || []).map((i: any) => i.name)])
  })
)

const total = computed(() => {
  if (props.kind === 'crops') return crops.length
  if (props.kind === 'fish') return fish.length
  if (props.kind === 'dishes') return dishes.length
  return brews.length
})

const shown = computed(() => {
  if (props.kind === 'crops') return filteredCrops.value.length
  if (props.kind === 'fish') return filteredFish.value.length
  if (props.kind === 'dishes') return filteredDishes.value.length
  return filteredBrews.value.length
})

const placeholder = computed(() => {
  if (props.kind === 'crops') return '搜索作物名称、类别、种子…'
  if (props.kind === 'fish') return '搜索鱼名、水域、稀有度…'
  if (props.kind === 'dishes') return '搜索菜名、食材、厨具…'
  return '搜索酒名、原料、效果…'
})
</script>

<template>
  <div class="cat" :class="`cat--${kind}`">
    <div class="cat-toolbar">
      <label class="cat-search">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.2-3.2" />
        </svg>
        <input v-model="query" type="search" :placeholder="placeholder" />
      </label>

      <div class="cat-filters">
        <template v-if="kind === 'crops'">
          <div class="cat-filter">
            <span class="cat-filter__label">类别</span>
            <button v-for="c in cropCats" :key="c" class="cat-chip" :class="{ 'is-on': isOn('category', c as string) }" @click="toggle('category', c as string)">{{ c }}</button>
          </div>
          <div class="cat-filter">
            <span class="cat-filter__label">季节</span>
            <button v-for="s in cropSeasons" :key="s" class="cat-chip" :class="{ 'is-on': isOn('season', s as string) }" @click="toggle('season', s as string)">{{ s }}</button>
          </div>
        </template>

        <template v-else-if="kind === 'fish'">
          <div class="cat-filter">
            <span class="cat-filter__label">稀有度</span>
            <button v-for="r in fishRarities" :key="r" class="cat-chip" :class="{ 'is-on': isOn('rarity', r as string) }" @click="toggle('rarity', r as string)">{{ r }}</button>
          </div>
          <div class="cat-filter">
            <span class="cat-filter__label">水域</span>
            <button v-for="w in fishWaters" :key="w" class="cat-chip" :class="{ 'is-on': isOn('water', w as string) }" @click="toggle('water', w as string)">{{ w }}</button>
          </div>
        </template>

        <template v-else-if="kind === 'dishes'">
          <div class="cat-filter">
            <span class="cat-filter__label">厨具</span>
            <button v-for="c in dishCookwares" :key="c" class="cat-chip" :class="{ 'is-on': isOn('cookware', c as string) }" @click="toggle('cookware', c as string)">{{ c }}</button>
          </div>
          <div v-if="dishCats.length > 1" class="cat-filter">
            <span class="cat-filter__label">类别</span>
            <button v-for="c in dishCats" :key="c" class="cat-chip" :class="{ 'is-on': isOn('dishcat', c as string) }" @click="toggle('dishcat', c as string)">{{ c }}</button>
          </div>
        </template>

        <template v-else>
          <div class="cat-filter">
            <span class="cat-filter__label">工艺</span>
            <button
              v-for="p in ['免蒸馏', '需蒸馏']"
              :key="p"
              class="cat-chip"
              :class="{ 'is-on': isOn('distill', p) }"
              @click="toggle('distill', p)"
            >{{ p }}</button>
          </div>
          <div class="cat-filter">
            <span class="cat-filter__label">木桶</span>
            <button v-for="b in brewBarrels" :key="b" class="cat-chip" :class="{ 'is-on': isOn('barrel', b as string) }" @click="toggle('barrel', b as string)">{{ b }}</button>
          </div>
        </template>

        <button class="cat-reset" @click="reset">重置筛选</button>
      </div>
    </div>

    <div class="cat-count">
      共 <strong>{{ total }}</strong> 条，当前显示 <strong>{{ shown }}</strong> 条
    </div>

    <!-- 作物卡片 -->
    <template v-if="kind === 'crops'">
      <div v-if="filteredCrops.length" class="cat-cards">
        <article v-for="c in filteredCrops" :key="c.id" class="crop-card">
          <div class="crop-card__head">
            <h3>{{ c.name }}</h3>
            <span class="badge badge--soft">{{ c.category }}</span>
          </div>
          <div class="crop-card__seasons">
            <span v-for="s in seasonsOf(c)" :key="s" class="season-dot">{{ s }}</span>
          </div>
          <p class="crop-card__desc">{{ c.description || '—' }}</p>
          <dl class="crop-card__meta">
            <div><dt>种子</dt><dd>{{ c.seed_name || '—' }}</dd></div>
            <div><dt>收购价</dt><dd>{{ c.sell_price ?? '—' }}</dd></div>
          </dl>
        </article>
      </div>
      <div v-else class="cat-empty">没有找到匹配的作物，换个关键词试试。</div>
    </template>

    <!-- 鱼种表格 -->
    <template v-else-if="kind === 'fish'">
      <div v-if="filteredFish.length" class="cat-table-wrap">
        <table class="cat-table">
          <thead>
            <tr>
              <th>鱼种</th>
              <th>水域</th>
              <th>稀有度</th>
              <th class="num">基础价</th>
              <th>体长</th>
              <th>出没条件</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="f in filteredFish" :key="f.id">
              <td>
                <div class="cell-name">{{ f.name }}</div>
                <div class="cell-desc">{{ f.description }}</div>
              </td>
              <td><span class="badge badge--soft">{{ f.water }}</span></td>
              <td><span class="rar" :class="rarityClass(f.rarity)">{{ f.rarity }}</span></td>
              <td class="num">{{ f.base_price ?? '—' }}</td>
              <td class="nowrap">{{ sizeText(f) }}</td>
              <td>
                <span v-for="c in (f.conditions || [])" :key="c" class="mini-chip">{{ c }}</span>
                <span v-if="!(f.conditions || []).length" class="muted">—</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div v-else class="cat-empty">没有找到匹配的鱼种，换个关键词试试。</div>
      <p class="cat-footnote">卖价 ≈ 基础价 + 加价 × 体长；稀有度分为 普通 / 罕见 / 稀有 / 传说。</p>
    </template>

    <!-- 菜品表格 -->
    <template v-else-if="kind === 'dishes'">
      <div v-if="filteredDishes.length" class="cat-table-wrap">
        <table class="cat-table">
          <thead>
            <tr>
              <th>菜品</th>
              <th>厨具</th>
              <th>原料</th>
              <th class="num">饱食</th>
              <th class="num">收购价</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="d in filteredDishes" :key="d.id">
              <td>
                <div class="cell-name">{{ d.name }}</div>
                <div v-if="d.description" class="cell-desc">{{ d.description }}</div>
                <div v-if="d.effect" class="cell-effect">效果：{{ d.effect }}</div>
              </td>
              <td>
                <span v-if="dishCookware(d)" class="badge badge--soft">{{ dishCookware(d) }}</span>
                <span v-else class="muted">—</span>
              </td>
              <td>
                <span v-for="t in eachIngredient(d.ingredients)" :key="t" class="mini-chip">{{ t }}</span>
                <span v-if="!(d.ingredients || []).length" class="muted">—</span>
              </td>
              <td class="num">{{ d.hunger ?? '—' }}</td>
              <td class="num">{{ d.sell_price ?? '—' }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div v-else class="cat-empty">没有找到匹配的菜品，换个关键词试试。</div>
      <p class="cat-footnote">按菜谱配比下料可做出完美料理，回复与效果更强；成品可 <code>/sell</code> 出售。厨具为「—」的是新增群系特色菜，当前服务器配置暂未附带配方与收购价。</p>
    </template>

    <!-- 酒谱表格 -->
    <template v-else>
      <div v-if="filteredBrews.length" class="cat-table-wrap">
        <table class="cat-table cat-table--brews">
          <thead>
            <tr>
              <th>酒名</th>
              <th>原料</th>
              <th>工艺</th>
              <th>陈酿</th>
              <th class="num">酒精度</th>
              <th class="num">售价</th>
              <th>效果</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="b in filteredBrews" :key="b.id">
              <td>
                <div class="cell-name">{{ b.name }}</div>
                <div v-if="b.qualities && b.qualities.length" class="cell-desc">{{ b.qualities.join(' / ') }}</div>
                <div v-if="b.description" class="cell-desc">{{ b.description }}</div>
              </td>
              <td>
                <span v-for="t in eachIngredient(b.ingredients)" :key="t" class="mini-chip">{{ t }}</span>
              </td>
              <td class="nowrap">
                <div>煮 {{ b.cook_minutes ?? '—' }} 分钟</div>
                <div class="muted">{{ Number(b.distill_runs || 0) > 0 ? `蒸馏 ${b.distill_runs} 次` : '免蒸馏' }}</div>
              </td>
              <td class="nowrap">
                <div>{{ barrelText(b.barrel) }}</div>
                <div class="muted">{{ b.age_years ? `陈酿 ${b.age_years} 年` : '无需陈酿' }}</div>
              </td>
              <td class="num">
                <div>{{ b.alcohol != null ? `${b.alcohol}%` : '—' }}</div>
                <div class="muted">难度 {{ b.difficulty ?? '—' }}/10</div>
              </td>
              <td class="num">{{ b.sell_price ?? '—' }}</td>
              <td>
                <span v-for="e in (b.effects || [])" :key="e" class="mini-chip mini-chip--tone">{{ e }}</span>
                <span v-if="!(b.effects || []).length" class="muted">—</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div v-else class="cat-empty">没有找到匹配的酒谱，换个关键词试试。</div>
      <p class="cat-footnote">每瓶酒分劣质 / 普通 / 上品三档；陈酿每年约 5 分钟，一个木桶最多存放 6 瓶。售价为系统收购参考价，未标价的新酒可在游戏内确认。</p>
    </template>
  </div>
</template>
