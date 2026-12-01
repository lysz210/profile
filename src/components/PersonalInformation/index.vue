<template>
  <section>
    <h1>{{ uit('title') }}</h1>
    <dl>
      <dt>{{ uit('nominativo') }}</dt>
      <dd>
        <p>
          <span id="nome">{{ t('name') }}</span>
          <span id="cognome">{{ t('surname') }}</span>
        </p>
      </dd>

      <dt>{{ uit('socials') }}</dt>
      <dd>
        <ul class="flex list-none flex-wrap gap-4 pl-0">
          <li v-for="(social, i) in tm('socials')" :key="i">
            <span>{{ social.name }}</span>:
            <a v-if="social.url" :href="social.url" :title="social.name">{{
              social.username
            }}</a>
            <span v-else>{{ social.username }}</span>
          </li>
        </ul>
      </dd>
    </dl>
  </section>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import { messages as uiMessages } from './i18n';
import { messages } from '../../i18n/locales/personal_data';

const { t, tm } = useI18n({
  useScope: 'local',
  messages,
});

const { t: uit } = useI18n({
  useScope: 'isolated',
  messages: uiMessages,
});
</script>

<style scoped>
#nome,
#cognome {
  font-variant: small-caps;
  font-weight: 600;
}
</style>
