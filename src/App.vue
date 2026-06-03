<script setup>
// import HelloWorld from './components/HelloWorld.vue';
import Nav from './components/Nav.vue';
// import Cafe from './components/cafe.vue';
import Cafes from './components/cafes.vue';
import Footer from './components/Footer.vue';

/*
const cafes = [
  { id: 1, imagen: "https://images.pexels.com/photos/30173053/pexels-photo-30173053.jpeg", nombre: 'Café solo', precio: '1.20 €' },
  { id: 2, imagen: "", nombre: 'Café con leche', precio: '1.50 €' },
  { id: 3, imagen: "", nombre: 'Cortado', precio: '1.30 €' },
  { id: 4, imagen: "", nombre: 'Cappuccino', precio: '1.80 €' },
]
*/
</script>

<style></style>

<template>
  <!-- <HelloWorld /> -->
   <Nav />
  <!-- <div class="min-h-screen bg-amber-50 p-8">
    <div class="p-8">
      <h1 class="text-3xl font-medium mb-8">Carta de cafés</h1>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <Cafe v-for="cafe in cafes" :key="cafe.id" :imagen="cafe.imagen" :nombre="cafe.nombre" :precio="cafe.precio" />
      </div>
    </div>
  </div> -->
  <Cafes/>
  <Footer />
</template>
