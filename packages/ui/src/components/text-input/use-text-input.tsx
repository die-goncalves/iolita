import { createAnatomy } from '@zag-js/anatomy'
import { createScope, type Scope } from '@zag-js/core'
import { ariaAttr, dataAttr } from '@zag-js/dom-query'
import { normalizeProps, type PropTypes } from '@zag-js/react'
import { createSplitProps } from '@zag-js/utils'
import {
	type EffectCallback,
	type HTMLInputAutoCompleteAttribute,
	useId,
	useMemo,
	useState
} from 'react'

const parts = createAnatomy('text-input')
	.parts('errorText', 'input', 'label', 'root', 'supportingText')
	.build()

export type Parts = keyof typeof parts

type ElementIds = {
	root?: string | undefined
	label?: string | undefined
	input?: string | undefined
	supportingText?: string | undefined
	errorText?: string | undefined
}

const dom = {
	getErrorTextId: (ctx: Scope) =>
		ctx.ids?.errorText ?? `text-input:${ctx.id}:error-text`,
	getInputId: (ctx: Scope) => ctx.ids?.input ?? `text-input:${ctx.id}:input`,
	getLabelId: (ctx: Scope) => ctx.ids?.label ?? `text-input:${ctx.id}:label`,
	getRootId: (ctx: Scope) => ctx.ids?.root ?? `text-input:${ctx.id}:root`,
	getSupportingTextId: (ctx: Scope) =>
		ctx.ids?.supportingText ?? `text-input:${ctx.id}:supporting-text`
}

export type TextInputUserProps = {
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

export const splitTextInputProps = createSplitProps<TextInputUserProps>([
	'autoComplete',
	'disabled',
	'id',
	'ids',
	'invalid',
	'name',
	'readOnly',
	'required'
])

type TextInputApi<T extends PropTypes = PropTypes> = {
	getErrorTextProps: () => T['p']
	getInputProps: () => T['input']
	getLabelProps: () => T['label']
	getRootProps: () => T['element']
	getSupportingTextProps: () => T['div']
	invalid: boolean
}

export type UseTextInputReturn<T extends PropTypes = PropTypes> =
	TextInputApi<T> & {
		register: {
			errorText: EffectCallback
			supportingText: EffectCallback
		}
	}

export type UseTextInputProps = TextInputUserProps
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
