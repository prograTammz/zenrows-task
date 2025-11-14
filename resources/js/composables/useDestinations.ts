import { Integration as Destination } from '@/types';
import { ref, type Ref } from 'vue';

const destinations: Ref<Destination[]> = ref([]);
const loadingDestinations: Ref<boolean> = ref(false);
const destinationsError: Ref<string | null> = ref(null);

export function useDestinations(): {
    destinations: Ref<Destination[]>;
    loadingDestinations: Ref<boolean>;
    destinationsError: Ref<string | null>;
    fetchDestinations: () => Promise<void>;
} {
    async function fetchDestinations(): Promise<void> {
        loadingDestinations.value = true;
        destinationsError.value = null;

        try {
            const res = await fetch('/api/destinations', { credentials: 'include' });
            if (!res.ok) throw new Error('Failed to load destinations');
            const data = (await res.json()) as Destination[];
            destinations.value = data;
        } catch (e: unknown) {
            const msg = e instanceof Error ? e.message : String(e);
            console.error(e);
            destinationsError.value = msg || 'Failed to load destinations';
        } finally {
            loadingDestinations.value = false;
        }
    }

    return {
        destinations,
        loadingDestinations,
        destinationsError,
        fetchDestinations,
    };
}
