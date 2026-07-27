<script setup>
import { useRoute } from 'vue-router'
import Navbar from './components/layout/Navbar.vue'
import Footer from './components/layout/Footer.vue'

const route = useRoute()
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <Navbar v-if="!route.meta.hideNavbar" />
    <main class="flex-1">
      <router-view />
    </main>
    <Footer v-if="!route.meta.hideFooter" />
  </div>
</template>
