import { Integration as Origin } from '@/types';
import { ref, type Ref } from 'vue';

const origins: Ref<Origin[]> = ref([]);
const loadingOrigins: Ref<boolean> = ref(false);
const originsError: Ref<string | null> = ref(null);

export function useOrigins(): {
    origins: Ref<Origin[]>;
    loadingOrigins: Ref<boolean>;
    originsError: Ref<string | null>;
    fetchOrigins: () => Promise<void>;
} {
    async function fetchOrigins(): Promise<void> {
        loadingOrigins.value = true;
        originsError.value = null;

        try {
            const res = await fetch('/api/origins', { credentials: 'include' });
            if (!res.ok) throw new Error('Failed to load origins');
            const data = (await res.json()) as Origin[];
            origins.value = data;
        } catch (e: unknown) {
            const msg = e instanceof Error ? e.message : String(e);
            console.error(e);
            originsError.value = msg || 'Failed to load origins';
        } finally {
            loadingOrigins.value = false;
        }
    }

    return {
        origins,
        loadingOrigins,
        originsError,
        fetchOrigins,
    };
}
