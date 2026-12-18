import { props } from '@zag-js/checkbox'
import type {
	PropsWithDefault,
	UseCheckboxGroupProps,
	UseCheckboxProps
} from './checkbox.types'

export const propKeys: (keyof UseCheckboxProps)[] = props

export const defaultPropKeys: PropsWithDefault[] = ['value']

export const groupPropKeys: (keyof UseCheckboxGroupProps)[] = [
	'defaultValue',
	'disabled',
	'form',
	'getRootNode',
	'id',
	'ids',
	'invalid',
	'name',
	'onValueChange',
	'readOnly',
	'required',
	'value'
]
