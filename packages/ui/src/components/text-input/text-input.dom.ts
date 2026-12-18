import type { Scope } from '@zag-js/core'

export const getErrorTextId = (ctx: Scope) =>
	ctx.ids?.errorText ?? `text-input:${ctx.id}:error-text`

export const getInputId = (ctx: Scope) =>
	ctx.ids?.input ?? `text-input:${ctx.id}:input`

export const getLabelId = (ctx: Scope) =>
	ctx.ids?.label ?? `text-input:${ctx.id}:label`

export const getRootId = (ctx: Scope) =>
	ctx.ids?.root ?? `text-input:${ctx.id}:root`

export const getSupportingTextId = (ctx: Scope) =>
	ctx.ids?.supportingText ?? `text-input:${ctx.id}:supporting-text`
