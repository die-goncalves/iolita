import type { Scope } from '@zag-js/core'

export const getBodyId = (ctx: Scope) =>
	ctx.ids?.body ?? `tooltip:${ctx.id}:body`

export const getScrollAreaId = (ctx: Scope) =>
	ctx.ids?.scrollArea ?? `tooltip:${ctx.id}:scroll-area`

export const getScrollAreaViewportId = (ctx: Scope) =>
	ctx.ids?.scrollAreaViewport ?? `tooltip:${ctx.id}:scroll-area-viewport`
