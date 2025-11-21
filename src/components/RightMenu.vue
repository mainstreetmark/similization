<template lang="pug">
pre {{ RSRC }}
//- q-item(clickable tag="a" target="_blank" :href="props.link")
//-   q-item-section(v-if="props.icon" avatar)
//-     q-icon(:name="props.icon")
//-   q-item-section
//-     q-item-label {{ props.title }}
//-     q-item-label(caption) {{ props.caption }}
</template>

<script setup>
import { useRsrcStore } from 'stores/rsrc.store'
const RSRC = useRsrcStore().rsrc
</script>
