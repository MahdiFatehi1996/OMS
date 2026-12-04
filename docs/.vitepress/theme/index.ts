import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import WorkflowDiagram from './components/WorkflowDiagram.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('WorkflowDiagram', WorkflowDiagram)
  },
} satisfies Theme
