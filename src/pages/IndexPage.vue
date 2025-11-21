<template lang="pug">
q-page.flex.flex-center
  q-btn(label="Chop Wood" @click="addWood")
  p Wood: {{ RSRC.wood }}
</template>

<script setup>
import { useRsrcStore } from 'stores/rsrc.store'

const RSRC = useRsrcStore().rsrc

function addWood() {
  RSRC.wood++
}
</script>
