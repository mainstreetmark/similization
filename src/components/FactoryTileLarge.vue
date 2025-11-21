<template lang="pug">
q-card.factory-tile-large
  q-card-section
    .text-h6 {{ factory.name }}
    .text-subtitle2 {{ factory.description }}
  q-card-actions
    q-btn(size="xs" label="Destroy" @click="destroyFactory" icon="delete" color="negative")
</template>

<script setup>
import { computed } from 'vue'
import { useFactoriesStore } from 'stores/factories.store'
const FACTORIES = useFactoriesStore()
const props = defineProps({
  factory_id: {
    type: String,
    required: true,
  },
})

const factory = computed(() => {
  return FACTORIES.get_factory(props.factory_id) || {}
})

function destroyFactory() {
  FACTORIES.destroy_factory(props.factory_id)
}
</script>
