<script setup lang="ts">
import { withBase } from 'vitepress'
import GuideIcon from './GuideIcon.vue'

type HeroLink = { text: string; href: string; primary?: boolean }

const props = defineProps<{
  tone: string
  icon?: string
  kicker?: string
  title: string
  subtitle: string
  tags?: string
  links?: HeroLink[]
}>()

const tagList = (props.tags || '')
  .split(',')
  .map((t) => t.trim())
  .filter(Boolean)

const iconName = props.icon || props.tone
</script>

<template>
  <section class="gh" :class="`gh--${tone}`">
    <div class="gh__pattern" aria-hidden="true"></div>
    <div class="gh__body">
      <div class="gh__icon"><GuideIcon :name="iconName" /></div>
      <div class="gh__main">
        <p v-if="kicker" class="gh__kicker">{{ kicker }}</p>
        <h1 class="gh__title">{{ title }}</h1>
        <p class="gh__sub">{{ subtitle }}</p>
        <div v-if="tagList.length" class="gh__tags">
          <span v-for="t in tagList" :key="t">{{ t }}</span>
        </div>
        <div v-if="links && links.length" class="gh__links">
          <a
            v-for="l in links"
            :key="l.href"
            class="gh__link"
            :class="{ 'gh__link--primary': l.primary }"
            :href="withBase(l.href)"
          >
            {{ l.text }}
          </a>
        </div>
      </div>
    </div>
  </section>
</template>
