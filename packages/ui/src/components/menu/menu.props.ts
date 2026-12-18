import { props } from '@zag-js/menu'
import type { PropsWithDefault, UseMenuProps } from './menu.types'

export const propKeys: (keyof UseMenuProps)[] = props

export const defaultPropKeys: PropsWithDefault[] = [
	'closeOnSelect',
	'composite',
	'loopFocus',
	'positioning',
	'typeahead'
]
