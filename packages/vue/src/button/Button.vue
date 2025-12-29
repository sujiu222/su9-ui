<!-- <script setup lang="ts">
export type ButtonVariant = 'solid' | 'outline' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

const props = withDefaults(
  defineProps<{
    variant?: ButtonVariant;
    size?: ButtonSize;
    disabled?: boolean;
    type?: 'button' | 'submit' | 'reset';
  }>(),
  {
    variant: 'solid',
    size: 'md',
    disabled: false,
    type: 'button',
  }
);
</script>

<template>
  <button
    class="su9-btn"
    :class="[`su9-btn--${props.variant}`, `su9-btn--${props.size}`]"
    :disabled="props.disabled"
    :type="props.type"
  >
    <slot />
  </button>
</template>

<style scoped>
.su9-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;

  border-width: 1px;
  border-style: solid;
  border-color: var(--su9-btn-border, currentColor);
  border-radius: 0.5rem;

  background: var(--su9-btn-bg, transparent);
  color: var(--su9-btn-fg, currentColor);

  cursor: pointer;
  user-select: none;
}

.su9-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.su9-btn--sm {
  padding: 0.25rem 0.5rem;
  font-size: 0.875rem;
}

.su9-btn--md {
  padding: 0.5rem 0.75rem;
  font-size: 1rem;
}

.su9-btn--lg {
  padding: 0.625rem 1rem;
  font-size: 1.125rem;
}

.su9-btn--solid {
  background: var(--su9-btn-bg, currentColor);
  color: var(--su9-btn-fg, Canvas);
}

.su9-btn--outline {
  background: transparent;
}

.su9-btn--ghost {
  border-color: transparent;
  background: transparent;
}
</style> -->

<template>
  <button
    :disabled="disabled"
    :type="type"
    class="su9-btn"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
export type ButtonVariant = 'solid';
export type ButtonSize = 'sm';

defineOptions({ name: 'Su9VueButton' });

withDefaults(
  defineProps<{
    variant?: ButtonVariant;
    size?: ButtonSize;
    disabled?: boolean;
    type?: 'submit' | 'reset' | 'button' | undefined;
  }>(),
  {
    variant: 'solid',
    size: 'sm',
    disabled: false,
    type: 'button',
  }
);
</script>

<style scoped>
.su9-btn {
  display: block;
  width: 100px;
  height: 100px;
  background-color: red;
}
</style>
