<template lang="pug">
q-layout(view="hHh lpR fFf")
  q-header(elevated)
    q-toolbar
      q-btn(
        flat
        dense
        round
        icon="menu"
        aria-label="Menu"
        @click="leftDrawerOpen = !leftDrawerOpen"
      )
      q-toolbar-title Similization
      div Time: {{ worldStore.timeString }}
      q-btn(
        flat
        dense
        round
        icon="menu"
        aria-label="Menu"
        @click="rightDrawerOpen = !rightDrawerOpen"
      )
  q-drawer(v-model="leftDrawerOpen" show-if-above bordered)
    LeftMenu
  q-page-container
    router-view
  q-drawer(v-model="rightDrawerOpen" side="right" show-if-above bordered)
    RightMenu
</template>

<script setup>
import { ref } from 'vue'
import LeftMenu from 'src/components/LeftMenu.vue'
import RightMenu from 'src/components/RightMenu.vue'
import { useWorldStore } from 'src/stores/world.store'

const worldStore = useWorldStore()
const leftDrawerOpen = ref(false)
const rightDrawerOpen = ref(false)
</script>
