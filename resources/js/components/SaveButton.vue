<script setup lang="ts">
interface Props {
    label?: string;
    loading?: boolean;
    disabled?: boolean;
}

withDefaults(defineProps<Props>(), {
    label: 'Save',
    loading: false,
    disabled: false,
});

const emit = defineEmits<{
    (e: 'click'): void;
}>();

function handleClick() {
    emit('click');
}
</script>

<template>
    <button
        type="button"
        class="rounded-[8px] bg-indigo-500 px-6 py-3 text-sm font-semibold text-white transition focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:outline-none disabled:cursor-not-allowed disabled:bg-indigo-200"
        :disabled="disabled || loading"
        @click="handleClick"
    >
        <span v-if="loading">Saving...</span>
        <span v-else>{{ label }}</span>
    </button>
</template>
