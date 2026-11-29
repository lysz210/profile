<template>
  <!-- Outer wrapper: locks minimum height to full screen and stacks vertically -->
  <div class="min-h-screen flex flex-col">
    <!-- Header -->
    <header class="w-full pt-4 pb-6">
      <div class="flex items-end justify-center">
        <img
          :src="europassImage"
          alt="Logo Europass"
          title="Logo europass"
          class="h-14 w-auto object-contain"
        />
        <span
          class="-ml-16 -mb-1 font-serif font-bold text-sm tracking-tight text-slate-900"
        >
          C<span class="text-xs">URRICULUM</span> V<span class="text-xs"
            >ITAE</span
          >
        </span>
      </div>
    </header>

    <!-- Main Content: flex-1 pushes the footer to the bottom -->
    <main class="flex-1 w-full max-w-6xl mx-auto px-4 py-8">
      <PersonalInformation />
      <WorkExperience />
      <Education />
      <Skills />
      <Consent />
    </main>
  </div>
</template>

<script setup lang="ts">
import europassImage from '../assets/europass-inline.svg';
import PersonalInformation from '../components/PersonalInformation/index.vue';
import WorkExperience from '../components/WorkExperience/index.vue';
import Education from '../components/Education/index.vue';
import Skills from '../components/Skills/index.vue';
import Consent from '../components/Consent/index.vue';
</script>
