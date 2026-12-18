import { props } from '@zag-js/tooltip'
import type { PropsWithDefault, UseTooltipProps } from './tooltip.types'

export const propKeys: (keyof UseTooltipProps)[] = props

export const defaultPropKeys: PropsWithDefault[] = [
	'closeDelay',
	'closeOnClick',
	'closeOnEscape',
	'closeOnPointerDown',
	'closeOnScroll',
	'id',
	'interactive',
	'openDelay',
	'positioning'
]
