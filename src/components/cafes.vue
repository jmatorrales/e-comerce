<script setup>
import { ref } from 'vue'
import listaCafes from './listaCafes.vue';
import ResumenPedido from './ResumenPedido.vue'

const pedido = ref([])
const añadir = (cafe) => pedido.value.push(cafe)
</script>

<template>
    <div class="min-h-screen bg-[#F4EDE4]">
        <p class="text-3xl text-[#2B1F17]">Nuestros cafés</p>
        <listaCafes @añadir="añadir" />
        <ResumenPedido :pedido="pedido" />
    </div>
</template>
