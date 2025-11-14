<script setup lang="ts">
import { Integration } from '@/types';

interface Props {
    title: string;
    items: Integration[];
    selectedId: number | string | null;
    disabled?: boolean;
}

const props = defineProps<Props>();

const emit = defineEmits<{
    (e: 'select', id: number | string): void;
}>();

function handleSelect(id: number | string) {
    if (props.disabled) return;
    emit('select', id);
}
</script>

<template>
    <section>
        <h2 class="py-5 font-heading text-lg text-xl font-semibold">
            {{ title }}
        </h2>

        <div v-if="items.length === 0" class="text-sm text-slate-400">No {{ title.toLowerCase() }} found.</div>

        <div v-else class="space-y-3">
            <button
                v-for="item in items"
                :key="item.id"
                type="button"
                class="w-full rounded-xl border p-5 text-left shadow-sm transition focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                :class="[
                    selectedId === item.id ? 'border-indigo-500 bg-indigo-50' : 'border-slate-200 bg-white hover:border-indigo-200',
                    disabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer',
                ]"
                :disabled="disabled"
                @click="handleSelect(item.id)"
            >
                <div class="flex items-center gap-4">
                    <img v-if="item.image" :src="item.image" alt="" class="mb-2 h-12 w-12 rounded-md object-cover" />

                    <div class="flex flex-col gap-1">
                        <p class="font-bold">
                            {{ item.name }}
                        </p>
                        <p v-if="item.description" class="line-clamp-2 text-xs text-[#515867]">
                            {{ item.description }}
                        </p>
                    </div>
                </div>
            </button>
        </div>
    </section>
</template>
