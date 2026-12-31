// Standalone page: it has its own look, so it skips mountSite.js (Bootstrap,
// site styles) and the optional trackers. It stores nothing in the browser.
import { createApp } from 'vue'
import '@fontsource-variable/archivo/wdth.css'
import './assets/portfolio.css'
import PortfolioPage from './PortfolioPage.vue'

createApp(PortfolioPage).mount('#app')
