import { ariaAttr, dataAttr } from '@zag-js/dom-query'
import { normalizeProps, useMachine } from '@zag-js/react'
import { type CollectionItem, connect } from '@zag-js/select'
import { createSplitProps } from '@zag-js/utils'
import { useId, useMemo, useState } from 'react'
import { removeUndefinedProps } from '../../utils/remove-undefined-props'
import { parts } from './select.anatomy'
import * as dom from './select.dom'
import { machine } from './select.machine'
import { defaultPropKeys } from './select.props'
import type {
	PropsWithDefault,
	UseSelectProps,
	UseSelectReturn
} from './select.types'

export function useSelect<T extends CollectionItem = CollectionItem>(
	props: UseSelectProps<T>
): UseSelectReturn<T> {
	const generatedId = useId()

	const { id = generatedId, invalid = false, ...useSelectProps } = props

	const [defaultProps, machineProps] =
		createSplitProps<Pick<UseSelectProps<T>, PropsWithDefault>>(
			defaultPropKeys
		)(useSelectProps)

	const defaults = removeUndefinedProps(defaultProps)

	const service = useMachine(machine, {
		id,
		invalid,
		...machineProps,
		...defaults
	})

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
			hasSupportingText && dom.getSupportingTextId(service.scope),
			hasErrorText && invalid && dom.getErrorTextId(service.scope)
		]
			.filter(Boolean)
			.join(' ') || undefined

	const getErrorTextProps = () =>
		normalizeProps.element({
			...parts.errorText.attrs,
			id: dom.getErrorTextId(service.scope)
		})

	const getSupportingTextProps = () =>
		normalizeProps.element({
			...parts.supportingText.attrs,
			id: dom.getSupportingTextId(service.scope)
		})

	const api = connect(service, normalizeProps)

	const getHiddenSelectProps = () => ({
		...api.getHiddenSelectProps(),
		'aria-describedby': describedBy,
		'aria-invalid': ariaAttr(invalid),
		'data-invalid': dataAttr(invalid)
	})

	return {
		...api,
		describedBy,
		getErrorTextProps,
		getHiddenSelectProps,
		getSupportingTextProps,
		invalid,
		register
	}
}
