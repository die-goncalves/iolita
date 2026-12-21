import type { Api, ItemProps, Machine, Props } from '@zag-js/radio-group'
import type { PropTypes } from '@zag-js/react'
import type { EffectCallback } from 'react'
import type { DefaultPropKeys } from '../../types/infer-types'

declare module '@zag-js/radio-group' {
	export interface ElementIds {
		errorText?: string | undefined
		itemIndicator?: ((value: string) => string) | undefined
		supportingText?: string | undefined
	}
}

export type PropsWithDefault = DefaultPropKeys<Machine>

export type RadioGroupApi<T extends PropTypes = PropTypes> = Api<T> & {
	getErrorTextProps: () => T['p']
	getItemIndicatorProps: (props: ItemProps) => T['element']
	getSupportingTextProps: () => T['div']
	invalid: boolean
}

export type UseRadioGroupProps = Omit<Props, 'id'> & { id?: string }

export type UseRadioGroupReturn<T extends PropTypes = PropTypes> =
	RadioGroupApi<T> & {
		register: {
			errorText: EffectCallback
			supportingText: EffectCallback
		}
	}
