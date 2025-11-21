// keep track of environmental variables, notably time.
import { defineStore } from 'pinia'

export const useWorldStore = defineStore('world', {
  state: () => ({
    time: 0, // days
  }),
  getters: {
    timeString: (state) => {
      const years = Math.floor(state.time / 365)
      const months = Math.floor((state.time % 365) / 30)
      const days = state.time % 30
      return `${years}y ${months}m ${days}d`
    },
  },
  persist: {
    paths: ['time'],
  },
})
