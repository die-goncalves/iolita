import type { Scope } from '@zag-js/core'

export const getErrorTextId = (ctx: Scope) =>
	ctx.ids?.errorText ?? `radio-group:${ctx.id}:error-text`

export const getItemIndicatorId = (ctx: Scope, value: string) =>
	ctx.ids?.itemIndicator?.(value) ??
	`radio-group:${ctx.id}:radio:item-indicator:${value}`

export const getSupportingTextId = (ctx: Scope) =>
	ctx.ids?.supportingText ?? `radio-group:${ctx.id}:supporting-text`
