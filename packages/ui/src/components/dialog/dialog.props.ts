import { props } from '@zag-js/dialog'
import type { PropsWithDefault, UseDialogProps } from './dialog.types'

export const propKeys: (keyof UseDialogProps)[] = props

export const defaultPropKeys: PropsWithDefault[] = [
	'closeOnEscape',
	'closeOnInteractOutside',
	'initialFocusEl',
	'modal',
	'preventScroll',
	'restoreFocus',
	'role',
	'trapFocus'
]
