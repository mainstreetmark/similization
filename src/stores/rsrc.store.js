import { defineStore } from 'pinia'
import { useFactoriesStore } from './factories.store'

const resourceModules = import.meta.glob('../rsrc/*.json', { eager: true })
const resource_list = Object.values(resourceModules)
  .map((module) => module.default || module)
  .reduce((acc, resource) => {
    acc[resource.id] = resource
    return acc
  }, {})

export const useRsrcStore = defineStore('rsrc', {
  state: () => ({
    rsrc: {
      wood: 0,
    },
  }),
  persist: {
    paths: ['rsrc'],
  },
  getters: {
    get_resource: (state) => (resource) => {
      return state.list_resources[resource] || {}
    },
    list_resources: () => {
      return resource_list
    },
    get_resource_rate: () => (resource) => {
      const FACTORIES = useFactoriesStore()

      for (const factory_id in FACTORIES.factories) {
        const factory = FACTORIES.get_factory(factory_id)
        if (factory.produces[resource]) {
          return (factory.produces[resource] * FACTORIES.factories[factory.id]) / factory.rate
        }
      }
      return 0
    },
  },
  actions: {
    consume(resource, amount) {
      this.rsrc[resource] -= amount
      if (this.rsrc[resource] < 0) {
        this.rsrc[resource] = 0
      }
    },
  },
})
//
