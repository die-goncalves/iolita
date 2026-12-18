import { props } from '@zag-js/presence'
import type { UsePresenceProps } from './presence.types'

export const propKeys: (keyof UsePresenceProps)[] = [...props, 'unmountOnExit']
