<script setup lang="ts">
import type { Component, HTMLAttributes } from "vue"
import type { RouteLocationRaw } from "vue-router"
import type { ButtonVariants } from "."
import { buttonVariants } from "."
import { cn } from '~/lib/utils'
import { iconRegistry, type IconName } from '~/components/ui/icons'

interface Props {
  variant?: ButtonVariants["variant"]
  size?: ButtonVariants["size"]
  class?: HTMLAttributes["class"]
  type?: 'button' | 'submit' | 'reset'
  to?: RouteLocationRaw
  href?: string
  target?: string
  disabled?: boolean
  loading?: boolean
  loadingText?: string
  icon?: Component | IconName
  iconRight?: Component | IconName
  ariaLabel?: string
}

const props = withDefaults(defineProps<Props>(), {
  variant: "primary",
  size: "default",
  type: "button",
  disabled: false,
  loading: false,
})

function isIconName(val: unknown): val is IconName {
  return typeof val === 'string' && val in iconRegistry
}

const iconSizeClasses = computed(() => {
  switch (props.size) {
    case 'xs':
    case 'icon-xs':
    case 'sm':
    case 'icon-sm':
      return 'h-3.5 w-3.5'
    case 'lg':
    case 'icon-lg':
      return 'h-4.5 w-4.5'
    case 'xl':
      return 'h-5 w-5'
    case 'md':
    case 'default':
    case 'icon':
    case 'icon-md':
    default:
      return 'h-4 w-4'
  }
})
</script>

<template>
  <!-- 1. NuxtLink when `to` is provided -->
  <NuxtLink
    v-if="to"
    :to="to"
    :aria-label="ariaLabel"
    :class="cn(buttonVariants({ variant, size }), props.class)"
  >
    <!-- Left Icon / Loader -->
    <AppIcon
      v-if="loading"
      name="spinner"
      :class="['animate-spin shrink-0', iconSizeClasses]"
    />
    <AppIcon
      v-else-if="isIconName(icon)"
      :name="icon"
      :class="[iconSizeClasses, 'shrink-0']"
    />
    <component
      :is="icon"
      v-else-if="icon"
      :class="[iconSizeClasses, 'shrink-0']"
    />
    <slot name="icon" />

    <!-- Label -->
    <span v-if="loading && loadingText">{{ loadingText }}</span>
    <slot v-else />

    <!-- Right Icon -->
    <AppIcon
      v-if="isIconName(iconRight) && !loading"
      :name="iconRight"
      :class="[iconSizeClasses, 'shrink-0']"
    />
    <component
      :is="iconRight"
      v-else-if="iconRight && !loading"
      :class="[iconSizeClasses, 'shrink-0']"
    />
    <slot name="icon-right" />
  </NuxtLink>

  <!-- 2. Anchor tag when `href` is provided -->
  <a
    v-else-if="href"
    :href="href"
    :target="target"
    :rel="target === '_blank' ? 'noopener noreferrer' : undefined"
    :aria-label="ariaLabel"
    :class="cn(buttonVariants({ variant, size }), props.class)"
  >
    <!-- Left Icon / Loader -->
    <AppIcon
      v-if="loading"
      name="spinner"
      :class="['animate-spin shrink-0', iconSizeClasses]"
    />
    <AppIcon
      v-else-if="isIconName(icon)"
      :name="icon"
      :class="[iconSizeClasses, 'shrink-0']"
    />
    <component
      :is="icon"
      v-else-if="icon"
      :class="[iconSizeClasses, 'shrink-0']"
    />
    <slot name="icon" />

    <!-- Label -->
    <span v-if="loading && loadingText">{{ loadingText }}</span>
    <slot v-else />

    <!-- Right Icon -->
    <AppIcon
      v-if="isIconName(iconRight) && !loading"
      :name="iconRight"
      :class="[iconSizeClasses, 'shrink-0']"
    />
    <component
      :is="iconRight"
      v-else-if="iconRight && !loading"
      :class="[iconSizeClasses, 'shrink-0']"
    />
    <slot name="icon-right" />
  </a>

  <!-- 3. Standard Native Button -->
  <button
    v-else
    :type="type"
    :disabled="disabled || loading"
    :aria-label="ariaLabel"
    :class="cn(buttonVariants({ variant, size }), props.class)"
  >
    <!-- Left Icon / Loader -->
    <AppIcon
      v-if="loading"
      name="spinner"
      :class="['animate-spin shrink-0', iconSizeClasses]"
    />
    <AppIcon
      v-else-if="isIconName(icon)"
      :name="icon"
      :class="[iconSizeClasses, 'shrink-0']"
    />
    <component
      :is="icon"
      v-else-if="icon"
      :class="[iconSizeClasses, 'shrink-0']"
    />
    <slot name="icon" />

    <!-- Label -->
    <span v-if="loading && loadingText">{{ loadingText }}</span>
    <slot v-else />

    <!-- Right Icon -->
    <AppIcon
      v-if="isIconName(iconRight) && !loading"
      :name="iconRight"
      :class="[iconSizeClasses, 'shrink-0']"
    />
    <component
      :is="iconRight"
      v-else-if="iconRight && !loading"
      :class="[iconSizeClasses, 'shrink-0']"
    />
    <slot name="icon-right" />
  </button>
</template>
