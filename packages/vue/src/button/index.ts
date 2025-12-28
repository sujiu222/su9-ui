import type { App, Plugin } from 'vue';
import Button from './Button.vue';

export type { ButtonSize, ButtonVariant } from './Button.vue';

const ButtonPlugin = Button as typeof Button & Plugin;

ButtonPlugin.install = (app: App) => {
  app.component(Button.name ?? 'Button', Button);
  return app;
};

export default ButtonPlugin;
