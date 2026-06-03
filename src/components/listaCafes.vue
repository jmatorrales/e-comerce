<script setup>
import cafes from '@/data/cafes.json'

import { reactive } from 'vue' // Importamos reactive para el formulario

const emit = defineEmits(['añadir'])

// Definimos el objeto reactivos con los campos del form
// el reactive se usa para un objeto con varios campos donde puede mutar
const form = reactive({
    nombre: '',
    categoria: 'personalizado',
    precio: 6,
    contenido: ''
})



// Función que se ejecuta al enviar los datos
function handleSubmit() {
    emit('añadir', { ...form });
    form.nombre = '';
    form.contenido = '';
}

</script>

<!-- ChildComponent.vue -->
<template>
    <div class="grid grid-cols-2 md:grid-cols-3 gap-4 p-6">
        <div v-for="cafe in cafes" :key="cafe.id" class="rounded-xl overflow-hidden shadow">
            <img :src="cafe.imagen" :alt="cafe.nombre" class="w-full h-40 object-cover" />
            <div class="p-3 bg-[#D4B483]">
                <h3 class="font-medium text-sm text-[#2B1F17]">{{ cafe.nombre }}</h3>
                <span class="text-xs text-[#5C4033]">{{ cafe.categoria }}</span>
                <p class="text-sm font-semibold mt-1 text-[#5C4033]">{{ cafe.precio }}€</p>
                <button @click="emit('añadir', cafe)"
                    class="text-sm px-4 py-2 rounded-lg border border-amber-700 text-white bg-[#C1440E] hover:bg-[#8B2E0A]">
                    Añadir
                </button>
            </div>
        </div>
        <div class="rounded-xl overflow-hidden shadow bg-[#D4B483] p-6">
            <h3 class="font-medium text-sm text-[#2B1F17]">Personalizado</h3>
            <!-- Pequeño formulario para añadir un cafe personalizado -->
            <!-- para enviar los datos usamos @submit pero si añadimos un .prevent, evitamos que la pagina se refresque -->
            <form @submit.prevent="handleSubmit()">
                <label class="block text-sm font-medium mb-1">nombre</label>
                <input v-model="form.nombre" type="text" class="w-full border border-gray-300 rounded-md px-3 py-2
                    focus:outline-none focus:ring-2 focus:ring-blue-500" required />
                <label>¿que quieres que lleve el cafe?</label>
                <textarea v-model="form.contenido" class="w-full border border-gray-300 rounded-md px-3 py-2
                    focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none h-20" required></textarea>
                <button
                    class="text-sm px-4 py-2 rounded-lg border border-amber-700 text-white bg-[#C1440E] hover:bg-[#8B2E0A]">
                    Añadir
                </button>
            </form>
        </div>
    </div>
</template>