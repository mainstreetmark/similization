<template lang="pug">
div.q-ma-md
  CreateFactory(v-for="factory in FACTORIES" :key="factory.id" :factory_id="factory.id")
</template>

<script setup>
import { useRsrcStore } from 'stores/rsrc.store'
import { useFactoriesStore } from 'stores/factories.store'

import CreateFactory from 'src/components/CreateFactory.vue'
const RSRC = useRsrcStore().rsrc
const FACTORIES = useFactoriesStore().list_factories
</script>
