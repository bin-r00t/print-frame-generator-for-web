<template>
    <div class="left-side h-full w-full max-w-screen overflow-x-hidden flex flex-col gap-4">
        <!-- <h1 class="font-bold text-lg">打印表格生成插件</h1>
        <nav class="border max-w-[800px] p-2">
            <ul class="flex gap-2">
                <li><button :class="{ 'bg-slate-300': active === 'config' }"
                        class="px-4 py-1 rounded text-slate-700 hover:bg-slate-300 cursor-pointer transition"
                        @click="active = 'config'">配置</button>
                </li>
                <li><button :class="{ 'bg-slate-300': active === 'json' }"
                        class="px-4 py-1 rounded text-slate-700 hover:bg-slate-300 cursor-pointer transition"
                        @click="active = 'json'">JSON</button>
                </li>
                <li><button :class="{ 'bg-slate-300': active === 'about' }"
                        class="px-4 py-1 rounded text-slate-700 hover:bg-slate-300 cursor-pointer transition"
                        @click="active = 'about'">关于</button>
                </li>
                <li><button :class="{ 'bg-slate-300': preview }"
                        class="px-4 py-1 rounded text-slate-700 hover:bg-slate-300 cursor-pointer transition"
                        @click="$emit('update:preview', !preview)">预览</button>
                </li>
            </ul>
        </nav> -->

        <!-- <About v-if="active === 'about'" />
        <Config v-if="active === 'config'" /> -->
        <Config />
    </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import Config from './d/Config.vue';
import About from './d/About.vue';


const preview = defineModel('preview')

const active = ref('about')
</script>

<style scoped></style>