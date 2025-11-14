// src/composables/useConfigurations.js
import { ref, type Ref } from 'vue';

interface Configuration {
    id: number;
    origin_id: number;
    destination_id: number;
    [name: string]: unknown;
}

interface ConfigurationsApiResponse {
    guest_session_id: string | null;
    configurations: Configuration[];
}

const configurations: Ref<Configuration[]> = ref([]);
const guestSessionId: Ref<string | null> = ref(null);

const loadingConfigurations: Ref<boolean> = ref(false);
const savingConfiguration: Ref<boolean> = ref(false);
const configurationsError: Ref<string | null> = ref(null);

export function useConfigurations(): {
    configurations: Ref<Configuration[]>;
    guestSessionId: Ref<string | null>;
    loadingConfigurations: Ref<boolean>;
    savingConfiguration: Ref<boolean>;
    configurationsError: Ref<string | null>;
    fetchConfigurations: () => Promise<void>;
    createConfiguration: (originId: number, destinationId: number) => Promise<void>;
    deleteConfiguration: (id: number) => Promise<void>;
} {
    async function fetchConfigurations(): Promise<void> {
        loadingConfigurations.value = true;
        configurationsError.value = null;

        try {
            const res = await fetch('/api/configurations', {
                credentials: 'include',
            });
            if (!res.ok) throw new Error('Failed to load configurations');

            const data = (await res.json()) as ConfigurationsApiResponse;
            guestSessionId.value = data.guest_session_id;
            configurations.value = data.configurations;
        } catch (e: unknown) {
            const msg = e instanceof Error ? e.message : String(e);
            console.error(e);
            configurationsError.value = msg || 'Failed to load configurations';
        } finally {
            loadingConfigurations.value = false;
        }
    }

    async function createConfiguration(originId: number, destinationId: number): Promise<void> {
        // prevent duplicates
        const exists = configurations.value.some((c) => c.origin_id === originId && c.destination_id === destinationId);
        if (exists) return;

        savingConfiguration.value = true;
        configurationsError.value = null;

        try {
            const res = await fetch('/api/configurations', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify({
                    origin_id: originId,
                    destination_id: destinationId,
                    settings: { enabled: true },
                }),
            });

            if (!res.ok) throw new Error('Failed to save combination');

            const created = (await res.json()) as Configuration;
            configurations.value = [...configurations.value, created];
        } catch (e: unknown) {
            const msg = e instanceof Error ? e.message : String(e);
            console.error(e);
            configurationsError.value = msg || 'Failed to save combination';
            throw e;
        } finally {
            savingConfiguration.value = false;
        }
    }

    async function deleteConfiguration(id: number): Promise<void> {
        configurationsError.value = null;

        try {
            const res = await fetch(`/api/configurations/${id}`, {
                method: 'DELETE',
                credentials: 'include',
            });

            if (!res.ok) throw new Error('Failed to delete configuration');

            configurations.value = configurations.value.filter((c) => c.id !== id);
        } catch (e: unknown) {
            const msg = e instanceof Error ? e.message : String(e);
            console.error(e);
            configurationsError.value = msg || 'Failed to delete configuration';
        }
    }

    return {
        configurations,
        guestSessionId,
        loadingConfigurations,
        savingConfiguration,
        configurationsError,
        fetchConfigurations,
        createConfiguration,
        deleteConfiguration,
    };
}
