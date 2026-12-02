import { useLocale } from '../../locale'
import { useTimeZone } from '../../time-zone'

export const useHttpHeaders = function (): {
  commonHeaders: Ref<Record<string, string>, Record<string, string>>
} {
  const { locale } = useLocale()
  const { timeZone } = useTimeZone()

  const commonHeaders: Ref<Record<string, string>> = computed(() => ({
    Accept: 'application/json',
    'Accept-Language': locale.value,
    'Time-Zone': timeZone.value.client,
  }))

  return { commonHeaders }
}
