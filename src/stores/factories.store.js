import { defineStore } from 'pinia'
import { useRsrcStore } from './rsrc.store'

// Load all factory definitions from the factories folder
const factoryModules = import.meta.glob('../factories/*.json', { eager: true })
const factory_list = Object.values(factoryModules)
  .map((module) => module.default || module)
  .reduce((acc, factory) => {
    acc[factory.id] = factory
    return acc
  }, {})

console.log(factory_list)

export const useFactoriesStore = defineStore('factories', {
  state: () => ({
    factories: {},
  }),
  getters: {
    get_factory: (state) => (factory_id) => {
      return state.list_factories[factory_id]
    },
    list_factories: () => {
      return factory_list
    },
  },
  actions: {
    create_factory(factory_id) {
      const factory = factory_list[factory_id]
      if (!factory) {
        return
      }
      const rsrcStore = useRsrcStore()
      // Check if we have enough resources
      for (const resource of Object.keys(factory.cost)) {
        rsrcStore.consume(resource, factory.cost[resource])
      }

      // Add factory
      if (this.factories[factory_id]) {
        this.factories[factory_id]++
      } else {
        this.factories[factory_id] = 1
      }
    },
    destroy_factory(factory_id) {
      if (this.factories[factory_id]) {
        this.factories[factory_id]--
      }
    },
  },
  persist: {
    paths: ['factories'],
  },
})
