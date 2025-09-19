<script setup lang="ts">
import LeftPanel from './components/LeftPanel.vue';
import PreviewPanel from './components/RightPanel.vue';

import { ref } from 'vue';

const previewMode = ref(false);

</script>

<template>
  <div class="min-h-screen bg-neutral-100 flex">
    <div class="left w-1 flex-1">
      <LeftPanel v-model:preview="previewMode" />
    </div>
    <div class="right w-0 flex-1 bg-red-100" v-if="previewMode">
      <PreviewPanel />
    </div>
  </div>
</template>