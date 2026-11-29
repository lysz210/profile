<script setup lang="ts">
import type { LocalizedLink } from '../i18n/types';

withDefaults(
  defineProps<{
    link: LocalizedLink | string;
    external?: boolean;
  }>(),
  {
    external: true,
  },
);
</script>

<template>
  <span v-if="typeof link === 'string'">{{ link }}</span>
  <a
    v-else
    :href="link.href"
    :title="link.title"
    :target="external ? '_blank' : undefined"
    :rel="external ? 'noopener noreferrer' : undefined"
    class="underline hover:opacity-80"
  >
    {{ link.label }}
  </a>
</template>
