<template>
  <section>
    <h1>{{ uit('title') }}</h1>
    <dl>
      <template v-for="(skill, i) in itSkills" :key="i">
        <dt>{{ skill.title }}</dt>
        <dd v-if="skill.content">
          <ul>
            <li v-for="(content, j) in skill.content" :key="j">
              <span v-if="typeof content === 'string'">{{ content }}</span>
              <template v-else>
                <span>{{ content.title }}</span>
                <ul
                  v-if="content.content"
                  class="flex list-none flex-wrap items-center gap-x-2"
                >
                  <li
                    v-for="(subcontent, k) in content.content"
                    :key="k"
                    class="after:ml-2 after:content-['-'] last:after:content-none"
                  >
                    {{ subcontent }}
                  </li>
                </ul>
              </template>
            </li>
          </ul>
        </dd>
      </template>
    </dl>
  </section>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import { messages as uiMessages } from './i18n';
import { IT_SKILL_KEYS, messages } from '../../i18n/locales/it_skills';
import { computed } from 'vue';

const { t: uit } = useI18n({
  useScope: 'isolated',
  messages: uiMessages,
});

const { tm } = useI18n({
  useScope: 'isolated',
  messages,
});

const itSkills = computed(() => IT_SKILL_KEYS.map((skill) => tm(skill)));
</script>
