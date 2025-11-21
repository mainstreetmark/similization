<template lang="pug">
router-view
</template>

<script setup>
import { onMounted, onUnmounted } from 'vue'
import { useWorldStore } from 'stores/world.store'

import { useFactoriesStore } from 'stores/factories.store'
import { useRsrcStore } from 'stores/rsrc.store'
const FACTORIES = useFactoriesStore()
const RSRC = useRsrcStore().rsrc

const worldStore = useWorldStore()
let timerInterval = null

const RATE = 1

onMounted(() => {
  clearInterval(timerInterval)
  timerInterval = setInterval(() => {
    Tick()
  }, 1000)
})

onUnmounted(() => {
  if (timerInterval) {
    clearInterval(timerInterval)
  }
})

function Tick() {
  worldStore.time += RATE
  for (const factory_id in FACTORIES.factories) {
    const factory = FACTORIES.get_factory(factory_id)
    if (factory.produces) {
      for (const resource in factory.produces) {
        if (!RSRC[resource]) RSRC[resource] = 0
        RSRC[resource] +=
          (factory.produces[resource] * FACTORIES.factories[factory_id] * RATE) / factory.rate
      }
    }
  }
}
</script>
