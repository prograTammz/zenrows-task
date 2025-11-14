<script setup lang="ts">
import Footer from '@/components/Footer.vue';
import Navigation from '@/components/Navigation.vue';
</script>

<template>
    <div class="flex min-h-screen flex-col bg-slate-50">
        <Navigation />
        <main class="flex-1">
            <slot />
        </main>

        <Footer />
    </div>
</template>
