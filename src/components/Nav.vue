<script setup>
import pandaLogo from '../assets/red_panda_icon.png';
</script>

<template>
    <nav class="h-24 flex justify-between items-center px-6 bg-amber-950">
        <div class="flex items-center gap-3">
            <img :src="pandaLogo" alt="Red Panda Coffee logo" class="h-16 w-auto">
            <p class="text-amber-200 font-bold tracking-widest uppercase text-3xl">Red Panda Coffee</p>
        </div>
        <button
            class="flex items-center gap-2 px-4 py-2 rounded-xl text-white bg-[#C1440E] hover:bg-[#a33a0c] transition-colors">
            Carrito
        </button>
    </nav>
</template>