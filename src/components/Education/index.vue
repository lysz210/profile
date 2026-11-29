<template>
  <section>
    <h1>{{ uit('title') }}</h1>
    <dl>
      <template v-for="(education, i) in tm('education')" :key="i">
        <dt>
          <strong>
            <MaebeLink :link="education.corso" />
          </strong>
          - <MaebeLink :link="education.istituto" />
        </dt>
        <dd>{{ education.periodo }}</dd>
      </template>

      <dt>{{ uit('lingue.madre') }}</dt>
      <dd>{{ t('languages.motherTongue') }}</dd>

      <dt>{{ uit('lingue.altre') }}</dt>
      <dd>
        <table>
          <thead>
            <tr>
              <th></th>
              <th>{{ uit('lingue.altreCols.comprensione') }}</th>
              <th>{{ uit('lingue.altreCols.parlato') }}</th>
              <th>{{ uit('lingue.altreCols.scritto') }}</th>
            </tr>
          </thead>
          <tfoot>
            <tr>
              <td colspan="4" class="whitespace-pre-line">
                {{ uit('lingue.altreFooter') }}
              </td>
            </tr>
          </tfoot>
          <tbody>
            <tr v-for="(language, i) in tm('languages.others')" :key="i">
              <td>{{ language.name }}</td>
              <td>{{ language.comprensione }}</td>
              <td>{{ language.parlato }}</td>
              <td>{{ language.scritto }}</td>
            </tr>
          </tbody>
        </table>
      </dd>

      <dt>{{ uit('patente') }}</dt>
      <dd>{{ t('patente') }}</dd>
    </dl>
  </section>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import { messages as uiMessages } from './i18n';
import MaebeLink from '../MaybeLink.vue';
import { messages } from '../../i18n/locales/education';

const { t: uit } = useI18n({
  useScope: 'isolated',
  messages: uiMessages,
});

const { t, tm } = useI18n({
  useScope: 'isolated',
  messages,
});
</script>
