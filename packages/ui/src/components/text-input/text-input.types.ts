import type { PropTypes } from '@zag-js/react'
import type { EffectCallback, HTMLInputAutoCompleteAttribute } from 'react'

export type ElementIds = {
	root?: string | undefined
	label?: string | undefined
	input?: string | undefined
	supportingText?: string | undefined
	errorText?: string | undefined
}

export type TextInputApi<T extends PropTypes = PropTypes> = {
	getErrorTextProps: () => T['p']
	getInputProps: () => T['input']
	getLabelProps: () => T['label']
	getRootProps: () => T['element']
	getSupportingTextProps: () => T['div']
	invalid: boolean
}

export type UseTextInputProps = {
	autoComplete?: HTMLInputAutoCompleteAttribute | undefined
	disabled?: boolean | undefined
	getRootNode?: (() => ShadowRoot | Document | Node) | undefined
	id?: string | undefined
	ids?: ElementIds | undefined
	invalid?: boolean | undefined
	name?: string | undefined
	readOnly?: boolean | undefined
	required?: boolean | undefined
}

export type UseTextInputReturn<T extends PropTypes = PropTypes> =
	TextInputApi<T> & {
		register: {
			errorText: EffectCallback
			supportingText: EffectCallback
		}
	}
