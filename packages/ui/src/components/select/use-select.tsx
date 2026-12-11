import { createMachine, type Scope } from '@zag-js/core'
import {
	ariaAttr,
	dataAttr,
	observeAttributes,
	raf,
	scrollIntoView
} from '@zag-js/dom-query'
import {
	getInteractionModality,
	setInteractionModality
} from '@zag-js/focus-visible'
import { normalizeProps, type PropTypes, useMachine } from '@zag-js/react'
import {
	type Api,
	anatomy,
	machine as baseMachine,
	props as baseProps,
	type CollectionItem,
	connect,
	type Machine,
	type Props
} from '@zag-js/select'
import { createSplitProps } from '@zag-js/utils'
import { type EffectCallback, useId, useMemo, useState } from 'react'
import type { DefaultPropKeys, UserProps } from '../../types/infer-types'
import { removeUndefinedProps } from '../../utils/remove-undefined-props'

declare module '@zag-js/select' {
	export interface ElementIds {
		errorText?: string | undefined
		supportingText?: string | undefined
	}
}

const parts = anatomy.extendWith('errorText', 'supportingText').build()

export type Parts = keyof typeof parts

const dom = {
	getContentId: (ctx: Scope) => ctx.ids?.content ?? `select:${ctx.id}:content`,
	getContentEl: (ctx: Scope) => ctx.getById(dom.getContentId(ctx)),
	getErrorTextId: (ctx: Scope) =>
		ctx.ids?.errorText ?? `select:${ctx.id}:error-text`,
	getItemId: (ctx: Scope, id: string | number) =>
		ctx.ids?.item?.(id) ?? `select:${ctx.id}:option:${id}`,
	getItemEl: (ctx: Scope, id: string | number | null) => {
		if (id == null) return null
		return ctx.getById(dom.getItemId(ctx, id))
	},
	getSupportingTextId: (ctx: Scope) =>
		ctx.ids?.supportingText ?? `select:${ctx.id}:supporting-text`
}

const getScrollParent = (
	el: HTMLElement | null,
	boundary: HTMLElement | null
): HTMLElement | null => {
	let node = el?.parentElement ?? null
	while (node) {
		const { overflowY } = getComputedStyle(node)
		if (overflowY === 'auto' || overflowY === 'scroll') return node
		if (node === boundary) break
		node = node.parentElement
	}
	return boundary
}

const machine = createMachine({
	...baseMachine,
	implementations: {
		...baseMachine.implementations,
		effects: {
			...baseMachine.implementations?.effects,
			scrollToHighlightedItem({ context, prop, scope }) {
				const exec = (immediate: boolean) => {
					const highlightedValue = context.get('highlightedValue')
					if (highlightedValue == null) return
					// don't scroll into view if we're using the pointer (or null when focus-trap autofocuses)
					const modality = getInteractionModality()
					if (modality === 'pointer') return
					const contentEl = dom.getContentEl(scope)
					const scrollToIndexFn = prop('scrollToIndexFn')
					if (scrollToIndexFn) {
						const highlightedIndex =
							prop('collection').indexOf(highlightedValue)
						scrollToIndexFn?.({
							index: highlightedIndex,
							immediate,
							getElement: () => dom.getItemEl(scope, highlightedValue)
						})
						return
					}
					const itemEl = dom.getItemEl(scope, highlightedValue)
					const scrollEl = getScrollParent(itemEl, contentEl)
					scrollIntoView(itemEl, { rootEl: scrollEl, block: 'nearest' })
				}
				const rafCleanup = raf(() => {
					setInteractionModality('virtual')

					const contentEl = dom.getContentEl(scope)
					if (!contentEl) return
					const groups = Array.from(
						contentEl.querySelectorAll<HTMLElement>('[data-part=item-group]')
					)
					const containers = groups.length > 0 ? groups : [contentEl]
					console.log(groups, containers)
					const SELECTED =
						'[data-part=item][data-state=checked], [data-part=item][aria-selected=true]'
					for (const container of containers) {
						const selected = container.querySelector<HTMLElement>(SELECTED)
						if (!selected) container.scrollTo(0, 0)
					}

					exec(true)
				})
				const contentEl = () => dom.getContentEl(scope)
				const observerCleanup = observeAttributes(contentEl, {
					defer: true,
					attributes: ['data-activedescendant'],
					callback() {
						exec(false)
					}
				})
				return () => {
					rafCleanup()
					observerCleanup()
				}
			}
		}
	},
	states: {
		...baseMachine.states,
		open: {
			...baseMachine.states.open,
			exit: []
		}
	}
})

export type SelectUserProps = UserProps<Machine>

type SelectApi<
	T extends PropTypes = PropTypes,
	V extends CollectionItem = CollectionItem
> = Api<T, V> & {
	describedBy: string | undefined
	getErrorTextProps: () => T['p']
	getSupportingTextProps: () => T['div']
	invalid: boolean
}

export type UseSelectReturn<T extends CollectionItem = CollectionItem> =
	SelectApi<PropTypes, T> & {
		register: {
			supportingText: EffectCallback
			errorText: EffectCallback
		}
	}

export type UseSelectProps<T extends CollectionItem = CollectionItem> = Omit<
	Props<T>,
	'id'
> & { id?: string }

export const propKeys: (keyof UseSelectProps)[] = baseProps

export type PropsWithDefault = DefaultPropKeys<Machine>

const defaultPropKeys: PropsWithDefault[] = [
	'closeOnSelect',
	'collection',
	'composite',
	'loopFocus',
	'positioning'
]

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
