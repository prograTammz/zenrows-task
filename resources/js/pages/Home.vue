<script setup lang="ts">
import { computed, onMounted } from 'vue';
//Components
import ConfigurationsList from '@/Components/ConfigurationsList.vue';
import ErrorMessage from '@/Components/ErrorMessage.vue';
import Hero from '@/components/Hero.vue';
import IntegrationList from '@/Components/IntegrationList.vue';
import SaveButton from '@/Components/SaveButton.vue';
import SessionInfo from '@/Components/SessionInfo.vue';
//Layout
import AppLayout from '@/layouts/AppLayout.vue';
// Composables
import { useConfigurations } from '@/composables/useConfigurations';
import { useDestinations } from '@/composables/useDestinations';
import { useOrigins } from '@/composables/useOrigins';
import { useSelection } from '@/composables/useSelection';

const { origins, loadingOrigins, originsError, fetchOrigins } = useOrigins();

const { destinations, loadingDestinations, destinationsError, fetchDestinations } = useDestinations();

const {
    configurations,
    guestSessionId,
    loadingConfigurations,
    savingConfiguration,
    configurationsError,
    fetchConfigurations,
    createConfiguration,
    deleteConfiguration,
} = useConfigurations();

const { selectedOriginId, selectedDestinationId, isSaveDisabled, selectOrigin, selectDestination, resetSelection } = useSelection();

const loading = computed(() => loadingOrigins.value || loadingDestinations.value || loadingConfigurations.value);

const errorMessage = computed<string | null>(() => {
    return originsError.value || destinationsError.value || configurationsError.value || null;
});

async function handleSave() {
    if (isSaveDisabled.value) return;
    try {
        await createConfiguration(selectedOriginId.value, selectedDestinationId.value);
        resetSelection();
    } catch {}
}

onMounted(async () => {
    await Promise.all([fetchOrigins(), fetchDestinations(), fetchConfigurations()]);
});
</script>

<template>
    <AppLayout>
        <section class="mx-auto max-w-5xl py-10">
            <p v-if="loading" class="mb-4 text-center text-sm text-slate-500">Loading data...</p>

            <div class="relative grid grid-cols-1 gap-10 md:grid-cols-2">
                <IntegrationList title="Origins" :items="origins" :selected-id="selectedOriginId" :disabled="loading" @select="selectOrigin" />

                <IntegrationList
                    title="Destinations"
                    :items="destinations"
                    :selected-id="selectedDestinationId"
                    :disabled="loading"
                    @select="selectDestination"
                />
            </div>

            <div class="mt-8 flex justify-center">
                <SaveButton
                    label="Save combination"
                    :disabled="isSaveDisabled || savingConfiguration"
                    :loading="savingConfiguration"
                    @click="handleSave"
                />
            </div>

            <ErrorMessage :message="errorMessage" />

            <ConfigurationsList
                class="mt-10"
                :configurations="configurations"
                :origins="origins"
                :destinations="destinations"
                @delete="deleteConfiguration"
            />

            <SessionInfo :session-id="guestSessionId" />
        </section>
        <Hero />
    </AppLayout>
</template>
