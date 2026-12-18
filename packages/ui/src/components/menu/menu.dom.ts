/**
 * Portions copied from Zag.js (https://github.com/chakra-ui/zag)
 * Source: https://github.com/chakra-ui/zag/blob/30923243faced9118822f190d3027a23ff0b3010/packages/machines/menu/src/menu.dom.ts
 * Copyright (c) 2021 Chakra UI. MIT License: see THIRD-PARTY-NOTICES
 * Addition: getSurfaceId helper
 */

import type { Scope } from '@zag-js/core'
import {
	contains,
	getByOwnerId,
	isHTMLElement,
	queryAll
} from '@zag-js/dom-query'
import type { Service } from '@zag-js/menu'
import { isFunction } from '@zag-js/utils'

export const getContentId = (ctx: Scope): string =>
	ctx.ids?.content ?? `menu:${ctx.id}:content`

export const getContentEl = (ctx: Scope): HTMLElement | null =>
	ctx.getById(getContentId(ctx))

export const getContextTriggerEls = (ctx: Scope) =>
	queryAll(
		ctx.getRootNode(),
		`[data-scope="menu"][data-part="context-trigger"]${getByOwnerId(ctx.id)}`
	)

export const getPortaledContentEl = (scope: Scope) =>
	getContentEl(scope) ?? scope.getDoc().getElementById(getContentId(scope))

export const getSurfaceId = (ctx: Scope): string =>
	ctx.ids?.surface ?? `menu:${ctx.id}:surface`

export const getTriggerId = (ctx: Scope, value?: string) => {
	const customId = ctx.ids?.trigger
	if (customId != null) return isFunction(customId) ? customId(value) : customId
	return value ? `menu:${ctx.id}:trigger:${value}` : `menu:${ctx.id}:trigger`
}

export const getTriggerEl = (ctx: Scope) => ctx.getById(getTriggerId(ctx))

export const getTriggerEls = (ctx: Scope) => {
	return queryAll(
		ctx.getRootNode(),
		`[data-scope="menu"][data-part="trigger"]${getByOwnerId(ctx.id)}`
	)
}

export const isTargetWithinMenuTree = (
	target: EventTarget | null,
	children: Record<string, Service>
) => {
	if (!isHTMLElement(target)) return false
	for (const child of Object.values(children)) {
		const childContent = getPortaledContentEl(child.scope)
		if (childContent && contains(childContent, target)) return true

		const nested = child.refs.get('children')
		if (nested && isTargetWithinMenuTree(target, nested)) return true
	}

	return false
}
