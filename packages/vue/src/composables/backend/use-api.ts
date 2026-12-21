import { useMutationApi, useQueryApi } from './api'

export const useApi = function () {
  return { mutation: useMutationApi, query: useQueryApi }
}
