<!-- resources/js/components/layout/AppFooter.vue -->
<script setup lang="ts"></script>

<template>
    <section class="w-full bg-white">
        <div class="mx-auto flex max-w-5xl flex-col items-center gap-[80px] px-4 py-16 text-center">
            <div class="flex flex-col">
                <h2 class="mb-2 w-full font-heading text-4xl font-bold text-slate-900">Didn’t see your target website?</h2>
                <p class="w-full text-center text-sm text-slate-500 md:text-base">We can scrape any website on the internet. Try it out for free!</p>
            </div>
            <form @submit.prevent="handleSubmit" class="flex flex-col items-start space-y-4">
                <label for="scrapeUrl" class="block text-sm font-semibold text-[#515867]"> URL to Scrape </label>
                <div class="flex w-full gap-4">
                    <!-- Input field -->
                    <input
                        id="scrapeUrl"
                        v-model="scrapeUrl"
                        type="url"
                        required
                        placeholder="https://example.com"
                        class="w-md rounded-lg border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                    />
                    <!-- Button -->
                    <button type="submit" class="rounded-lg bg-[#5050EC] px-6 py-3 font-bold text-white hover:bg-indigo-700">Scrape URL</button>
                </div>
            </form>
        </div>
        <div></div>
    </section>
</template>
