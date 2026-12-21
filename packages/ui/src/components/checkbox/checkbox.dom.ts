import type { Scope } from '@zag-js/core'

export const getGroupId = (ctx: Scope) =>
	ctx.ids?.group ?? `checkbox:${ctx.id}:group`

export const getGroupLabelId = (ctx: Scope) =>
	ctx.ids?.groupLabel ?? `checkbox:${ctx.id}:group-label`

export const getGroupErrorTextId = (ctx: Scope) =>
	ctx.ids?.groupErrorText ?? `checkbox-group:${ctx.id}:group-error-text`

export const getGroupSupportingTextId = (ctx: Scope) =>
	ctx.ids?.groupSupportingText ??
	`checkbox-group:${ctx.id}:group-supporting-text`
