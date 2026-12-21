import { props } from '@zag-js/select'
import type { PropsWithDefault, UseSelectProps } from './select.types'

export const propKeys: (keyof UseSelectProps)[] = props

export const defaultPropKeys: PropsWithDefault[] = [
	'closeOnSelect',
	'collection',
	'composite',
	'loopFocus',
	'positioning'
]
