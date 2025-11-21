<template lang="pug">
q-page.flex.flex-center
  q-btn(label="Chop Wood" @click="addWood")
  hr
  q-flex.row.wrap.justify-center.q-gutter-md(v-for="count,factory_id in FACTORIES.factories" )
    FactoryTileLarge(v-for="i in count" :key="factory_id + '-' + i" :factory_id="factory_id")
</template>

<script setup>
import { useRsrcStore } from 'stores/rsrc.store'
import { useFactoriesStore } from 'stores/factories.store'

import FactoryTileLarge from 'src/components/FactoryTileLarge.vue'
const FACTORIES = useFactoriesStore()
const RSRC = useRsrcStore().rsrc

function addWood() {
  RSRC.wood++
}
</script>
