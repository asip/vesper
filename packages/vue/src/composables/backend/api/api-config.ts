import { Ref } from '@vue/reactivity'
import { useConfigStore } from '~/stores/config-store'

export const useApiConfig = function (): {
  baseURL: Ref<string | undefined>
} {
  const { baseURL } = useConfigStore()

  return { baseURL }
}

// export type ApiConfigType = ReturnType<typeof useApiConfig>
