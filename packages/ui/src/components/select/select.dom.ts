/**
 * Portions copied from Zag.js (https://github.com/chakra-ui/zag)
 * Source: https://github.com/chakra-ui/zag/blob/30923243faced9118822f190d3027a23ff0b3010/packages/machines/select/src/select.dom.ts
 * Copyright (c) 2021 Chakra UI. MIT License: see THIRD-PARTY-NOTICES
 * Additions: errorText and supportingText helpers
 */

import type { Scope } from '@zag-js/core'

export const getErrorTextId = (ctx: Scope) =>
	ctx.ids?.errorText ?? `select:${ctx.id}:error-text`

export const getSupportingTextId = (ctx: Scope) =>
	ctx.ids?.supportingText ?? `select:${ctx.id}:supporting-text`

export const getContentId = (ctx: Scope) =>
	ctx.ids?.content ?? `select:${ctx.id}:content`

export const getItemId = (ctx: Scope, id: string | number) =>
	ctx.ids?.item?.(id) ?? `select:${ctx.id}:option:${id}`

export const getContentEl = (ctx: Scope) => ctx.getById(getContentId(ctx))

export const getItemEl = (ctx: Scope, id: string | number | null) => {
	if (id == null) return null
	return ctx.getById(getItemId(ctx, id))
}
