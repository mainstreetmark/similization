import { defineStore } from 'pinia'

export const useFactoriesStore = defineStore('factories', {
  state: () => ({
    fact: [],
  }),
})
