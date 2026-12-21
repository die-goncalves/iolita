import type { Scope } from '@zag-js/core'

export const getActionId = (ctx: Scope) =>
	ctx.ids?.action ?? `dialog:${ctx.id}:action`

export const getHeadlineId = (ctx: Scope) =>
	ctx.ids?.headline ?? `dialog:${ctx.id}:headline`
