<script setup>
// Importamos computed para recalcular automaticamente cuando cambia la dependencia
import { computed } from 'vue'

const props = defineProps({
    pedido: Array
})

//Inicializamos la variable donde almacenara el total del precio
const total = computed(() => {
    return props.pedido.reduce((acc, curr) => acc + curr.precio, 0)
})

</script>

<template>
    <div class="p-6 bg-white rounded-xl shadow mt-6">
        <h2 class="text-xl font-medium mb-4">Tu pedido</h2>

        <p v-if="pedido.length === 0" class="text-gray-400">
            No has añadido nada todavía
        </p>

        <ul v-else>
            <li v-for="(item, index) in pedido" :key="index" class="flex justify-between py-2 border-b border-gray-100">
                <span v-if="item.categoria == 'personalizado'">{{ item.categoria }} ({{ item.nombre }})</span>
                <span v-else>{{ item.nombre }}</span>
                <span class="font-medium">{{ item.precio }}€</span>
            </li>
            <li class="flex justify-between py-2 border-b border-gray-100">
                <span><p class="text-2xl">TOTAL</p></span>
                <span class="text-xl">{{ total }}€</span>
            </li>
        </ul>
    </div>
</template>