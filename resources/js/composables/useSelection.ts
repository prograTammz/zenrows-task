// src/composables/useSelection.js
import { computed, ref, Ref } from 'vue';

type Id = number | string;

const selectedOriginId: Ref<Id | null> = ref(null);
const selectedDestinationId: Ref<Id | null> = ref(null);

export function useSelection(): {
    selectedOriginId: Ref<Id | null>;
    selectedDestinationId: Ref<Id | null>;
    isSaveDisabled: import('vue').ComputedRef<boolean>;
    selectOrigin: (id: Id) => void;
    selectDestination: (id: Id) => void;
    resetSelection: () => void;
} {
    function selectOrigin(id: Id): void {
        // Toggle origin, and clear destination when origin changes
        if (selectedOriginId.value === id) {
            selectedOriginId.value = null;
            selectedDestinationId.value = null;
        } else {
            selectedOriginId.value = id;
            selectedDestinationId.value = null;
        }
    }

    function selectDestination(id: Id): void {
        // Only one destination allowed
        if (selectedDestinationId.value === id) {
            selectedDestinationId.value = null;
        } else {
            selectedDestinationId.value = id;
        }
    }

    function resetSelection(): void {
        selectedOriginId.value = null;
        selectedDestinationId.value = null;
    }

    const isSaveDisabled = computed<boolean>(() => !selectedOriginId.value || !selectedDestinationId.value);

    return {
        selectedOriginId,
        selectedDestinationId,
        isSaveDisabled,
        selectOrigin,
        selectDestination,
        resetSelection,
    };
}
