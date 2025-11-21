<template lang="pug">
router-view
</template>

<script setup>
import { onMounted, onUnmounted } from 'vue'
import { useWorldStore } from 'stores/world.store'

const worldStore = useWorldStore()
let timerInterval = null

onMounted(() => {
  timerInterval = setInterval(() => {
    worldStore.time++
  }, 1000)
})

onUnmounted(() => {
  if (timerInterval) {
    clearInterval(timerInterval)
  }
})
</script>
