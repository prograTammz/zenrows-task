<script setup lang="ts">
import { Configuration, Integration } from '@/types';
import { computed } from 'vue';

interface Props {
    configurations: Configuration[];
    origins: Integration[];
    destinations: Integration[];
}

const props = defineProps<Props>();

const emit = defineEmits<{
    (e: 'delete', id: number | string): void;
}>();

const originById = computed<Record<string, Integration>>(() => {
    const map: Record<string, Integration> = {};
    for (const o of props.origins) {
        map[String(o.id)] = o;
    }
    return map;
});

const destinationById = computed<Record<string, Integration>>(() => {
    const map: Record<string, Integration> = {};
    for (const d of props.destinations) {
        map[String(d.id)] = d;
    }
    return map;
});

function handleDelete(id: number | string) {
    emit('delete', id);
}
</script>

<template>
    <section>
        <div v-if="configurations.length === 0" class="text-sm text-slate-400">No configurations saved yet.</div>

        <ul v-else class="space-y-3">
            <li
                v-for="config in configurations"
                :key="config.id"
                class="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
                <div class="text-sm">
                    <div class="flex items-center gap-5">
                        <img :src="originById[String(config.origin_id)].image" alt="" class="mb-2 h-12 w-12 rounded-md object-cover" />
                        <img :src="destinationById[String(config.destination_id)].image" alt="" class="mb-2 h-12 w-12 rounded-md object-cover" />
                        <div class="flex flex-col">
                            <p class="text-sm font-bold text-slate-800">
                                {{ originById[String(config.origin_id)]?.name ?? 'Unknown origin' }}
                                +
                                {{ destinationById[String(config.destination_id)]?.name ?? 'Unknown destination' }}
                            </p>

                            <p class="mt-1 text-xs text-slate-400">
                                Origin ID: {{ config.origin_id }} · Destination ID:
                                {{ config.destination_id }}
                            </p>
                        </div>
                    </div>
                </div>

                <button type="button" class="text-xs font-medium text-[#0A5C5C] hover:underline" @click="handleDelete(config.id)">X</button>
            </li>
        </ul>
    </section>
</template>
