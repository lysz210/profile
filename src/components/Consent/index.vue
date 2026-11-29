<template>
  <section>
    <h1>{{ t('title') }}</h1>
    <p>{{ t('content') }}</p>
  </section>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import { messages } from './i18n';

const { t } = useI18n({
  useScope: 'local',
  messages,
});
</script>
