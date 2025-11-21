<template lang="pug">
template(v-for="resource in Object.keys(RSRC.rsrc)")
  q-item
    q-item-section(avatar)
      q-icon(:name="resource")
    q-item-section
      q-item-label {{ RSRC.get_resource(resource).name }}
      q-item-label(caption) {{ RSRC.get_resource(resource).description }}
    q-item-section(side)
      q-item-label {{ Math.floor(RSRC.rsrc[resource]).toLocaleString() }}
      q-item-label(caption) {{ RSRC.get_resource_rate(resource).toFixed(2) }}/d

pre {{ RSRC.rsrc }}
pre {{ FACTORIES.factories }}
</template>

<script setup>
import { useRsrcStore } from 'stores/rsrc.store'
import { useFactoriesStore } from 'stores/factories.store'
const RSRC = useRsrcStore()
const FACTORIES = useFactoriesStore()
</script>
