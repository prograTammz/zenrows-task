<script setup lang="ts">
interface Props {
    message: string | null;
}

const props = defineProps<Props>();
</script>

<template>
    <p v-if="props.message" class="mt-4 text-center text-sm text-red-500">
        {{ props.message }}
    </p>
</template>
