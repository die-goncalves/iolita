import { createScope } from '@zag-js/core'
import { ariaAttr, dataAttr } from '@zag-js/dom-query'
import { normalizeProps } from '@zag-js/react'
import { useId, useMemo, useState } from 'react'
import { parts } from './text-input.anatomy'
import * as dom from './text-input.dom'
import type { UseTextInputProps, UseTextInputReturn } from './text-input.types'

export const useTextInput = (props: UseTextInputProps): UseTextInputReturn => {
	const generatedId = useId()

	const {
		autoComplete,
		disabled,
		getRootNode,
		id = generatedId,
		ids,
		invalid = false,
		name,
		readOnly,
		required
	} = props

	const scope = useMemo(() => {
		return createScope({
			id,
			ids,
			getRootNode: () => (getRootNode?.() ?? document) as Document | ShadowRoot
		})
	}, [id, ids, getRootNode])

	const [hasSupportingText, setHasSupportingText] = useState(false)
	const [hasErrorText, setHasErrorText] = useState(false)

	const register = useMemo(
		() => ({
			supportingText: () => {
				setHasSupportingText(true)
				return () => setHasSupportingText(false)
			},
			errorText: () => {
				setHasErrorText(true)
				return () => setHasErrorText(false)
			}
		}),
		[]
	)

	const describedBy =
		[
			hasSupportingText && dom.getSupportingTextId(scope),
			hasErrorText && invalid && dom.getErrorTextId(scope)
		]
			.filter(Boolean)
			.join(' ') || undefined

	const getRootProps = () =>
		normalizeProps.element({
			...parts.root.attrs,
			id: dom.getRootId(scope),
			'data-disabled': dataAttr(disabled),
			'data-invalid': dataAttr(invalid),
			'data-readonly': dataAttr(readOnly)
		})

	const getLabelProps = () =>
		normalizeProps.label({
			...parts.label.attrs,
			id: dom.getLabelId(scope),
			htmlFor: dom.getInputId(scope),
			'data-disabled': dataAttr(disabled),
			'data-invalid': dataAttr(invalid),
			'data-readonly': dataAttr(readOnly),
			'data-required': dataAttr(required)
		})

	const getInputProps = () =>
		normalizeProps.input({
			...parts.input.attrs,
			id: dom.getInputId(scope),
			autoComplete,
			disabled,
			name,
			readOnly,
			required,
			'aria-describedby': describedBy,
			'aria-invalid': ariaAttr(invalid),
			'data-disabled': dataAttr(disabled),
			'data-invalid': dataAttr(invalid),
			'data-readonly': dataAttr(readOnly),
			'data-required': dataAttr(required)
		})

	const getSupportingTextProps = () =>
		normalizeProps.element({
			...parts.supportingText.attrs,
			id: dom.getSupportingTextId(scope)
		})

	const getErrorTextProps = () =>
		normalizeProps.element({
			...parts.errorText.attrs,
			id: dom.getErrorTextId(scope)
		})

	return {
		invalid,
		getRootProps,
		getLabelProps,
		getInputProps,
		getSupportingTextProps,
		getErrorTextProps,
		register
	}
}
