import { defineStore } from 'pinia'

export const useRsrcStore = defineStore('rsrc', {
  state: () => ({
    rsrc: {
      villagers: 2,
      wood: 0,
    },
  }),
  persist: {
    paths: ['rsrc'],
  },
})
