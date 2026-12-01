import { computed, type ComputedRef } from '@vue/reactivity'

import { format, tzDate } from '@formkit/tempo'

import { useConfigStore } from '~/stores/use-config-store'

import { useLocale } from './use-locale'
import { useDatetime } from './use-datetime'

interface TimeZone {
  client: string
  server: string
}

interface TZOptions {
  text: string
  value: string
}

export const useTimeZone = function (fmtDT = 'YYYY/MM/DD HH:mm'): {
  timeZone: ComputedRef<TimeZone>
  tzOptions: ComputedRef<TZOptions[]>
  toClientTZ: (datetime: string | null) => string
  toServerTZ: (datetime: string | null) => string
  formatWithTZ: (datetime: string | null, fmt: string) => string
} {
  const { locale } = useLocale()
  const { toISO8601, formatDT } = useDatetime(fmtDT)
  const { serverTZ } = useConfigStore()

  const clientTZ = computed<string>(() => Intl.DateTimeFormat().resolvedOptions().timeZone)

  const timeZone = computed<TimeZone>(() => ({
    client: clientTZ.value,
    server: serverTZ.value ? serverTZ.value : clientTZ.value,
  }))

  const tzOptions = computed<TZOptions[]>(() =>
    Intl.supportedValuesOf('timeZone').map((e) => ({ text: e, value: e })),
  )

  const tzServerDate = (datetime: string): Date => {
    return tzDate(toISO8601(datetime), timeZone.value.server)
  }

  const tzClientDate = (datetime: string): Date => {
    return tzDate(toISO8601(datetime), timeZone.value.client)
  }

  const toClientTZ = (datetime: string | null): string => {
    return timeZone.value.client === timeZone.value.server
      ? (datetime ?? '')
      : datetime
        ? format({
            date: tzServerDate(datetime),
            format: fmtDT,
            locale: locale.value,
            tz: timeZone.value.client,
          })
        : ''
  }

  const toServerTZ = (datetime: string | null): string => {
    return timeZone.value.client === timeZone.value.server
      ? (datetime ?? '')
      : datetime
        ? format({
            date: tzClientDate(datetime),
            format: fmtDT,
            locale: locale.value,
            tz: timeZone.value.server,
          })
        : ''
  }

  const formatWithTZ = (datetime: string | null, fmt: string): string => {
    return timeZone.value.client === timeZone.value.server
      ? formatDT(datetime, fmt)
      : datetime
        ? format({
            date: tzServerDate(datetime),
            format: fmt,
            locale: locale.value,
            tz: timeZone.value.client,
          })
        : ''
  }

  return { timeZone, tzOptions, toClientTZ, toServerTZ, formatWithTZ }
}
