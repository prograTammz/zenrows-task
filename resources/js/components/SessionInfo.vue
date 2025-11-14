<script setup lang="ts">
interface Props {
    sessionId: string | null;
}

const props = defineProps<Props>();
</script>

<template>
    <p v-if="props.sessionId" class="mt-8 text-xs text-slate-400">Guest session: {{ props.sessionId }}</p>
</template>
