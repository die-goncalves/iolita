import type { Scope } from '@zag-js/core'
import { dataAttr } from '@zag-js/dom-query'
import {
	type Api,
	anatomy,
	props as baseProps,
	connect,
	type ItemProps,
	type Machine,
	machine,
	type Props
} from '@zag-js/radio-group'
import { normalizeProps, type PropTypes, useMachine } from '@zag-js/react'
import { createSplitProps } from '@zag-js/utils'
import { type EffectCallback, useId, useMemo, useState } from 'react'
import type { DefaultPropKeys, UserProps } from '../../types/infer-types'
import { removeUndefinedProps } from '../../utils/remove-undefined-props'

declare module '@zag-js/radio-group' {
	export interface ElementIds {
		itemIndicator?: ((value: string) => string) | undefined
		supportingText?: string | undefined
		errorText?: string | undefined
	}
}

const parts = anatomy
	.extendWith('itemIndicator', 'supportingText', 'errorText')
	.build()

const dom = {
	getErrorTextId: (ctx: Scope) =>
		ctx.ids?.errorText ?? `radio-group:${ctx.id}:error-text`,
	getItemIndicatorId: (ctx: Scope, value: string) =>
		ctx.ids?.itemIndicator?.(value) ??
		`radio-group:${ctx.id}:radio:item-indicator:${value}`,
	getSupportingTextId: (ctx: Scope) =>
		ctx.ids?.supportingText ?? `radio-group:${ctx.id}:supporting-text`
}

export type RadioGroupUserProps = UserProps<Machine>

type RadioGroupApi<T extends PropTypes = PropTypes> = Api<T> & {
	getErrorTextProps: () => T['p']
	getItemIndicatorProps: (props: ItemProps) => T['element']
	getSupportingTextProps: () => T['div']
	invalid: boolean
}

export type UseRadioGroupReturn<T extends PropTypes = PropTypes> =
	RadioGroupApi<T> & {
		register: {
			supportingText: EffectCallback
			errorText: EffectCallback
		}
	}

export type UseRadioGroupProps = Omit<Props, 'id'> & { id?: string }

export const propKeys: (keyof UseRadioGroupProps)[] = baseProps

export type PropsWithDefault = DefaultPropKeys<Machine>

const defaultPropKeys: PropsWithDefault[] = ['orientation']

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
		getRootProps,
		getItemIndicatorProps,
		getSupportingTextProps,
		getErrorTextProps,
		invalid,
		register
	}
}
