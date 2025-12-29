import DefaultTheme from 'vitepress/theme';
import { Button, type ButtonSize, type ButtonVariant } from '@su9/vue';
import '@su9/vue/style.css';
import { type App } from 'vue';

export default {
  ...DefaultTheme,
  enhanceApp({ app }: { app: App }) {
    app.component('Su9Button', Button);
  },
};
