import type { PropTypes } from '@zag-js/react'
import type { Api, CollectionItem, Machine, Props } from '@zag-js/select'
import type { EffectCallback } from 'react'
import type { DefaultPropKeys } from '../../types/infer-types'

declare module '@zag-js/select' {
	export interface ElementIds {
		errorText?: string | undefined
		supportingText?: string | undefined
	}
}

export type PropsWithDefault = DefaultPropKeys<Machine>

export type SelectApi<
	T extends PropTypes = PropTypes,
	V extends CollectionItem = CollectionItem
> = Api<T, V> & {
	describedBy: string | undefined
	getErrorTextProps: () => T['p']
	getSupportingTextProps: () => T['div']
	invalid: boolean
}

export type UseSelectProps<T extends CollectionItem = CollectionItem> = Omit<
	Props<T>,
	'id'
> & { id?: string }

export type UseSelectReturn<T extends CollectionItem = CollectionItem> =
	SelectApi<PropTypes, T> & {
		register: {
			errorText: EffectCallback
			supportingText: EffectCallback
		}
	}
