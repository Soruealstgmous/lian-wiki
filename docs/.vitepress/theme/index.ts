import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'

import './style.css'
import './landing.css'
import './catalog.css'
import GuideIcon from './components/GuideIcon.vue'
import GuideHero from './components/GuideHero.vue'
import HomeLanding from './components/HomeLanding.vue'
import Catalog from './components/Catalog.vue'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('GuideIcon', GuideIcon)
    app.component('GuideHero', GuideHero)
    app.component('HomeLanding', HomeLanding)
    app.component('Catalog', Catalog)
  },
} satisfies Theme
