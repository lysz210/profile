<template>
  <section>
    <h1>{{ uit('title') }}</h1>

    <dl>
      <template v-for="work in workExperience" :key="work.from">
        <dt>{{ work.periodo }}</dt>
        <dd>
          <h2>{{ work.ruolo }}</h2>
          <p>
            <MaybeLink :link="work.azienda.link || work.azienda.name || ''" />
            <span v-if="work.azienda.address">
              - {{ work.azienda.address }}</span
            >
          </p>

          <ul v-if="work.attivita">
            <li v-for="(attivita, i) in work.attivita" :key="i">
              {{ attivita }}
            </li>
          </ul>

          <p>{{ work.settore }}</p>
        </dd>
      </template>
    </dl>
  </section>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import MaybeLink from '../MaybeLink.vue';
import { messages as uiMessages } from './i18n';
import {
  messages,
  WORK_EXPERIENCE_KEYS,
} from '../../i18n/locales/work_experience';
import { computed } from 'vue';

const { t: uit } = useI18n({
  useScope: 'isolated',
  messages: uiMessages,
});

const { tm } = useI18n({
  useScope: 'isolated',
  messages,
});

const workExperience = computed(() =>
  WORK_EXPERIENCE_KEYS.map((workKey) => tm(workKey)),
);
</script>
