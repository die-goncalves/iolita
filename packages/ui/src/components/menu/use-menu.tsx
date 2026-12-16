import { createMachine, type Scope } from '@zag-js/core'
import { trackDismissableElement } from '@zag-js/dismissable'
import {
	contains,
	getByOwnerId,
	getEventTarget,
	isHTMLElement,
	queryAll
} from '@zag-js/dom-query'
import {
	type Api,
	anatomy,
	machine as baseMachine,
	props as baseProps,
	connect,
	type Machine,
	type PositioningOptions,
	type Props,
	type Service
} from '@zag-js/menu'
import { normalizeProps, type PropTypes, useMachine } from '@zag-js/react'
import { createSplitProps, isFunction } from '@zag-js/utils'
import { useId } from 'react'
import type { DefaultPropKeys, UserProps } from '../../types/infer-types'
import { removeUndefinedProps } from '../../utils/remove-undefined-props'

const parts = anatomy.extendWith('surface').build()

export type Parts = keyof typeof parts

const dom = {
	getContentId: (ctx: Scope): string =>
		ctx.ids?.content ?? `menu:${ctx.id}:content`,
	getContentEl: (ctx: Scope): HTMLElement | null =>
		ctx.getById(dom.getContentId(ctx)),
	getContextTriggerEls: (ctx: Scope) =>
		queryAll(
			ctx.getRootNode(),
			`[data-scope="menu"][data-part="context-trigger"]${getByOwnerId(ctx.id)}`
		),
	getPortaledContentEl: (scope: Scope) =>
		dom.getContentEl(scope) ??
		scope.getDoc().getElementById(dom.getContentId(scope)),
	getSurfaceId: (ctx: Scope): string =>
		ctx.ids?.surface ?? `menu:${ctx.id}:surface`,
	getTriggerId: (ctx: Scope, value?: string) => {
		const customId = ctx.ids?.trigger
		if (customId != null)
			return isFunction(customId) ? customId(value) : customId
		return value ? `menu:${ctx.id}:trigger:${value}` : `menu:${ctx.id}:trigger`
	},
	getTriggerEl: (ctx: Scope) => ctx.getById(dom.getTriggerId(ctx)),
	getTriggerEls: (ctx: Scope) => {
		return queryAll(
			ctx.getRootNode(),
			`[data-scope="menu"][data-part="trigger"]${getByOwnerId(ctx.id)}`
		)
	},
	isTargetWithinMenuTree: (
		target: EventTarget | null,
		children: Record<string, Service>
	) => {
		if (!isHTMLElement(target)) return false
		for (const child of Object.values(children)) {
			const childContent = dom.getPortaledContentEl(child.scope)
			if (childContent && contains(childContent, target)) return true

			const nested = child.refs.get('children')
			if (nested && dom.isTargetWithinMenuTree(target, nested)) return true
		}

		return false
	}
}

function closeRootMenu(ctx: { parent: Service | null | undefined }) {
	let parent = ctx.parent
	while (parent?.context.get('isSubmenu')) {
		parent = parent.refs.get('parent')
	}
	parent?.send({ type: 'CLOSE' })
}

const machine = createMachine({
	...baseMachine,
	implementations: {
		...baseMachine.implementations,
		actions: {
			...baseMachine.implementations?.actions,
			suggestHighlightedItem({ context, event, refs }) {
				const value = event.value
				if (!value) return

				const current = context.get('highlightedValue')

				const isSiblingTriggerHighlighted =
					current != null &&
					current !== value &&
					Object.values(refs.get('children')).some(
						child => dom.getTriggerId(child.scope) === current
					)

				if (current != null && !isSiblingTriggerHighlighted) {
					context.set('lastHighlightedValue', value)
					return
				}

				context.set('highlightedValue', value)
			}
		},
		effects: {
			...baseMachine.implementations?.effects,
			trackInteractOutside({ refs, scope, prop, context, send }) {
				const getContentEl2 = () => dom.getContentEl(scope)
				let restoreFocus = true
				const isWithinAnyContextTrigger = (target: EventTarget | null) => {
					return dom
						.getContextTriggerEls(scope)
						.some(el => contains(el, target))
				}
				return trackDismissableElement(getContentEl2, {
					type: 'menu',
					defer: true,
					exclude: [
						dom.getTriggerEl(scope),
						...dom.getTriggerEls(scope)
					].filter(Boolean),
					onInteractOutside: prop('onInteractOutside'),
					onRequestDismiss: prop('onRequestDismiss'),
					onFocusOutside(event) {
						prop('onFocusOutside')?.(event)
						const target = getEventTarget(event.detail.originalEvent)
						if (isWithinAnyContextTrigger(target)) {
							event.preventDefault()
							return
						}
						if (dom.isTargetWithinMenuTree(target, refs.get('children'))) {
							event.preventDefault()
							return
						}
					},
					onEscapeKeyDown(event) {
						prop('onEscapeKeyDown')?.(event)

						if (context.get('isSubmenu')) {
							event.preventDefault()
							refs.get('parent')?.send({ type: 'FOCUS_MENU' })
							send({ type: 'CLOSE' })
							return
						}

						closeRootMenu({ parent: refs.get('parent') })
					},
					onPointerDownOutside(event) {
						prop('onPointerDownOutside')?.(event)
						const target = getEventTarget(event.detail.originalEvent)
						if (isWithinAnyContextTrigger(target) && event.detail.contextmenu) {
							event.preventDefault()
							return
						}
						restoreFocus = !event.detail.focusable
					},
					onDismiss() {
						send({ type: 'CLOSE', src: 'interact-outside', restoreFocus })
					}
				})
			}
		}
	}
})

export type MenuUserProps = UserProps<Machine>

type MenuApi<T extends PropTypes = PropTypes> = Api<T> & {
	getSurfaceProps: () => T['element']
}

export type UseMenuReturn<T extends PropTypes = PropTypes> = {
	api: MenuApi<T>
	service: Service
}

export type UseMenuProps = Omit<Props, 'id'> & { id?: string }

export const propKeys: (keyof UseMenuProps)[] = baseProps

export type PropsWithDefault = DefaultPropKeys<Machine>

const defaultPropKeys: PropsWithDefault[] = [
	'closeOnSelect',
	'composite',
	'loopFocus',
	'positioning',
	'typeahead'
]

export const useMenu = (props: UseMenuProps): UseMenuReturn => {
	const generatedId = useId()

	const {
		id = generatedId,
		positioning: userPositioning,
		...useMenuProps
	} = props

	const positioning: PositioningOptions = {
		placement: 'top',
		gutter: 8,
		overflowPadding: 8,
		arrowPadding: 0,
		...userPositioning
	}

	const [defaultProps, machineProps] =
		createSplitProps<Pick<UseMenuProps, PropsWithDefault>>(defaultPropKeys)(
			useMenuProps
		)

	const defaults = removeUndefinedProps(defaultProps)

	const service = useMachine(machine, {
		id,
		positioning,
		...machineProps,
		...defaults
	})

	const getSurfaceProps = () =>
		normalizeProps.element({
			...parts.surface.attrs,
			id: dom.getSurfaceId(service.scope)
		})

	const api = connect(service, normalizeProps)

	return { api: { ...api, getSurfaceProps }, service }
}
