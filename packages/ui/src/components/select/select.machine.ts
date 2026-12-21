/**
 * Portions adapted from Zag.js (https://github.com/chakra-ui/zag)
 * Source: https://github.com/chakra-ui/zag/blob/30923243faced9118822f190d3027a23ff0b3010/packages/machines/select/src/select.machine.ts
 * Copyright (c) 2021 Chakra UI. MIT License: see THIRD-PARTY-NOTICES
 * Changes: customized scrollToHighlightedItem and removed scrollContentToTop from exit
 */

import { createMachine } from '@zag-js/core'
import { observeAttributes, raf, scrollIntoView } from '@zag-js/dom-query'
import {
	getInteractionModality,
	setInteractionModality
} from '@zag-js/focus-visible'
import { machine as baseMachine } from '@zag-js/select'
import * as dom from './select.dom'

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

export const machine = createMachine({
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
