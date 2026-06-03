<script setup>
import listaCafes from './listaCafes.vue';
defineProps({
  imagen: String,
  nombre: String,
  precio: String,
})
</script>

<style>
</style>

<template>
  <div class="rounded-xl border border-gray-200 overflow-hidden bg-white">

    <img :src="imagen" class="w-full h-48 object-cover" alt="foto del café" />

    <div class="p-4">
      <p class="text-sm text-gray-400 mb-1">Espresso</p>
      <p class="text-lg font-medium mb-4">{{ nombre }}</p>

      <div class="flex items-center justify-between">
        <span class="text-base font-medium">{{ precio }}</span>
        <button class="text-sm px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-50">
          Pedir
        </button>
      </div>
    </div>

  </div>
</template>
