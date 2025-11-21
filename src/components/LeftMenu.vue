<template lang="pug">
div.q-ma-md
  q-btn(label="Build Sawmill")
</template>

<script setup>
import { useRsrcStore } from 'stores/rsrc.store'
const RSRC = useRsrcStore().rsrc
</script>
