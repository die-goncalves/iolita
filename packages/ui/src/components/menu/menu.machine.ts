/**
 * Portions adapted from Zag.js (https://github.com/chakra-ui/zag)
 * Source: https://github.com/chakra-ui/zag/blob/30923243faced9118822f190d3027a23ff0b3010/packages/machines/menu/src/menu.machine.ts
 * Copyright (c) 2021 Chakra UI. MIT License: see THIRD-PARTY-NOTICES
 * Changes: customized suggestHighlightedItem and trackInteractOutside
 */

import { createMachine } from '@zag-js/core'
import { trackDismissableElement } from '@zag-js/dismissable'
import { contains, getEventTarget } from '@zag-js/dom-query'
import { machine as baseMachine, type Service } from '@zag-js/menu'
import * as dom from './menu.dom'

function closeRootMenu(ctx: { parent: Service | null | undefined }) {
	let parent = ctx.parent
	while (parent?.context.get('isSubmenu')) {
		parent = parent.refs.get('parent')
	}
	parent?.send({ type: 'CLOSE' })
}

export const machine = createMachine({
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
