import { props } from '@zag-js/popover'
import type { PropsWithDefault, UsePopoverProps } from './popover.types'

export const propKeys: (keyof UsePopoverProps)[] = props

export const defaultPropKeys: PropsWithDefault[] = [
	'autoFocus',
	'closeOnEscape',
	'closeOnInteractOutside',
	'modal',
	'portalled',
	'positioning',
	'restoreFocus'
]
