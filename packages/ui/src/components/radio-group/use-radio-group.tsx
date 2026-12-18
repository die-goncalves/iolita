import { dataAttr } from '@zag-js/dom-query'
import { connect, type ItemProps, machine } from '@zag-js/radio-group'
import { normalizeProps, type PropTypes, useMachine } from '@zag-js/react'
import { createSplitProps } from '@zag-js/utils'
import { useId, useMemo, useState } from 'react'
import { removeUndefinedProps } from '../../utils/remove-undefined-props'
import { parts } from './radio-group.anatomy'
import * as dom from './radio-group.dom'
import { defaultPropKeys } from './radio-group.props'
import type {
	PropsWithDefault,
	UseRadioGroupProps,
	UseRadioGroupReturn
} from './radio-group.types'

export function useRadioGroup<T extends PropTypes = PropTypes>(
	props: UseRadioGroupProps
): UseRadioGroupReturn<T> {
	const generatedId = useId()

	const { id = generatedId, invalid = false, ...useRadioGroupProps } = props

	const [defaultProps, machineProps] =
		createSplitProps<Pick<UseRadioGroupProps, PropsWithDefault>>(
			defaultPropKeys
		)(useRadioGroupProps)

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

	const getSupportingTextProps = () =>
		normalizeProps.element({
			...parts.supportingText.attrs,
			id: dom.getSupportingTextId(service.scope)
		})

	const getErrorTextProps = () =>
		normalizeProps.element({
			...parts.errorText.attrs,
			id: dom.getErrorTextId(service.scope)
		})

	const getItemIndicatorProps = (props: ItemProps) =>
		normalizeProps.element({
			...parts.itemIndicator.attrs,
			id: dom.getItemIndicatorId(service.scope, props.value),
			'data-disabled': dataAttr(
				!!props.disabled || service.computed('isDisabled')
			),
			'data-invalid': dataAttr(!!props.invalid || !!service.prop('invalid')),
			'data-state':
				service.context.get('value') === props.value ? 'checked' : 'unchecked'
		})

	const api = connect(service, normalizeProps)

	const getRootProps = () => ({
		...api.getRootProps(),
		'aria-describedby': describedBy
	})

	return {
		...api,
		getErrorTextProps,
		getItemIndicatorProps,
		getRootProps,
		getSupportingTextProps,
		invalid,
		register
	}
}
