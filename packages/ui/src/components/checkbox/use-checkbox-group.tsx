import { createScope } from '@zag-js/core'
import { dataAttr } from '@zag-js/dom-query'
import { normalizeProps } from '@zag-js/react'
import { useCallback, useId, useMemo, useState } from 'react'
import { parts } from './checkbox.anatomy'
import * as dom from './checkbox.dom'
import type {
	ItemProps,
	UseCheckboxGroupProps,
	UseCheckboxGroupReturn
} from './checkbox.types'

export function useCheckboxGroup(
	props: UseCheckboxGroupProps
): UseCheckboxGroupReturn {
	const generatedId = useId()

	const {
		defaultValue,
		disabled,
		getRootNode,
		id = generatedId,
		ids,
		invalid = false,
		name,
		onValueChange,
		readOnly,
		required,
		value
	} = props

	const scope = useMemo(() => {
		return createScope({
			id,
			ids,
			getRootNode: () => (getRootNode?.() ?? document) as Document | ShadowRoot
		})
	}, [id, ids, getRootNode])

	const [hasGroupLabel, setHasGroupLabel] = useState(false)
	const [hasGroupSupportingText, setHasGroupSupportingText] = useState(false)
	const [hasGroupErrorText, setHasGroupErrorText] = useState(false)

	const register = useMemo(
		() => ({
			groupLabel: () => {
				setHasGroupLabel(true)
				return () => setHasGroupLabel(false)
			},
			groupSupportingText: () => {
				setHasGroupSupportingText(true)
				return () => setHasGroupSupportingText(false)
			},
			groupErrorText: () => {
				setHasGroupErrorText(true)
				return () => setHasGroupErrorText(false)
			}
		}),
		[]
	)

	const groupDescribedBy =
		[
			hasGroupSupportingText && dom.getGroupSupportingTextId(scope),
			hasGroupErrorText && invalid && dom.getGroupErrorTextId(scope)
		]
			.filter(Boolean)
			.join(' ') || undefined

	const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue ?? [])
	const isControlled = value !== undefined
	const groupValue = isControlled ? value : uncontrolledValue

	const setValue = useCallback(
		(next: string[]) => {
			if (!isControlled) {
				setUncontrolledValue(next)
			}
			onValueChange?.(next)
		},
		[isControlled, onValueChange]
	)

	const toggleValue = useCallback(
		(value: string) => {
			const next = groupValue.includes(value)
				? groupValue.filter(item => item !== value)
				: [...groupValue, value]

			setValue(next)
		},
		[groupValue, setValue]
	)

	const getGroupProps = () =>
		normalizeProps.element({
			...parts.group.attrs,
			role: 'group',
			'aria-labelledby': hasGroupLabel ? dom.getGroupLabelId(scope) : undefined,
			'aria-describedby': hasGroupLabel ? groupDescribedBy : undefined,
			'aria-disabled': disabled || undefined,
			'aria-readonly': readOnly || undefined,
			'data-disabled': dataAttr(disabled),
			'data-invalid': dataAttr(invalid),
			id: dom.getGroupId(scope),
			className: 'checkbox__group'
		})

	const getGroupLabelProps = () =>
		normalizeProps.element({
			...parts.groupLabel.attrs,
			'data-disabled': dataAttr(disabled),
			'data-invalid': dataAttr(invalid),
			id: dom.getGroupLabelId(scope),
			className: 'checkbox__groupLabel'
		})

	const getGroupSupportingTextProps = () =>
		normalizeProps.element({
			...parts.groupSupportingText.attrs,
			id: dom.getGroupSupportingTextId(scope),
			className: 'checkbox__groupSupportingText'
		})

	const getGroupErrorTextProps = () =>
		normalizeProps.element({
			...parts.groupErrorText.attrs,
			id: dom.getGroupErrorTextId(scope),
			className: 'checkbox__groupErrorText'
		})

	const getItemProps = useCallback(
		({ value = 'on', ...props }: ItemProps) => ({
			name,
			checked: groupValue.includes(value),
			onCheckedChange: () => toggleValue(value),
			disabled: props.disabled ?? disabled,
			readOnly,
			invalid: props.invalid ?? invalid,
			required: required && groupValue.length === 0 ? true : undefined
		}),
		[name, groupValue, toggleValue, disabled, readOnly, invalid, required]
	)

	return {
		hasGroupLabel,
		groupDescribedBy,
		disabled,
		getGroupProps,
		getGroupLabelProps,
		getGroupSupportingTextProps,
		getGroupErrorTextProps,
		getItemProps,
		invalid,
		register,
		required
	}
}
