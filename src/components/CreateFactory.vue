<template lang="pug">
q-btn.q-ma-sm(:label="factory.name" @click="createFactory" :icon="canCreate ? 'build' : 'error'" :disable="!canCreate")
  q-tooltip(:delay="500" anchor="center right" self="center left")
    .h6 Required Resources:
    li(v-for="resource in Object.keys(factory.cost)" :key="resource") {{ resource }}: {{ factory.cost[resource] }}
</template>

<script setup>
import { computed } from 'vue'
import { useFactoriesStore } from 'stores/factories.store'
import { useRsrcStore } from 'stores/rsrc.store'
const FACTORIES = useFactoriesStore()
const RSRC = useRsrcStore().rsrc

const props = defineProps({
  factory_id: {
    type: String,
    required: true,
  },
})

const factory = computed(() => {
  return FACTORIES.get_factory(props.factory_id) || {}
})

const canCreate = computed(() => {
  return Object.keys(factory.value.cost).every((resource) => {
    return RSRC[resource] >= factory.value.cost[resource]
  })
})

function createFactory() {
  FACTORIES.create_factory(props.factory_id)
}
</script>
