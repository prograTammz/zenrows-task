<!-- resources/js/components/layout/AppFooter.vue -->
<script setup lang="ts"></script>

<template>
    <footer class="bg-[#001414] py-20">
        <div class="mx-auto flex max-w-5xl flex-col items-center justify-between gap-[60px] px-4 py-4">
            <div class="flex w-full items-start">
                <div class="flex w-[320px] flex-col gap-5">
                    <div class="flex items-center gap-2">
                        <div class="h-5 w-5 rounded-full bg-white"></div>
                        <span class="text-xl text-white">navlogo</span>
                    </div>
                    <p class="ml-4 text-[#8D95A5]">
                        Web scraping API handles all anti-bot bypass for you with rotating proxies, headless browsers and more.
                    </p>
                </div>
            </div>
            <div class="flex w-full justify-between text-[#8D95A5]">
                <div class="flex items-center gap-2">
                    <span class="relative flex size-4">
                        <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-300 opacity-75"></span>
                        <span class="relative inline-flex size-4 rounded-full bg-green-400"></span>
                    </span>
                    <span>All services are online</span>
                </div>
                <p class="text-center text-sm">© 2024 Navlogo. All rights reserved.</p>
                <div></div>
            </div>
        </div>
    </footer>
</template>
