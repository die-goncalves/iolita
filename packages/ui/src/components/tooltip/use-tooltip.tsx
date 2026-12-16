import type { Scope } from '@zag-js/core'
import { normalizeProps, type PropTypes, useMachine } from '@zag-js/react'
import {
	type Api,
	anatomy,
	props as baseProps,
	connect,
	type Machine,
	machine,
	type PositioningOptions,
	type Props
} from '@zag-js/tooltip'
import { createSplitProps } from '@zag-js/utils'
import { useId } from 'react'
import type { DefaultPropKeys, UserProps } from '../../types/infer-types'
import { removeUndefinedProps } from '../../utils/remove-undefined-props'

declare module '@zag-js/tooltip' {
	export interface ElementIds {
		body?: string | undefined
		scrollArea?: string | undefined
		scrollAreaViewport?: string | undefined
	}
}

const parts = anatomy
	.extendWith('body', 'scrollArea', 'scrollAreaViewport')
	.build()

export type Parts = keyof typeof parts

const dom = {
	getBodyId: (ctx: Scope) => ctx.ids?.body ?? `tooltip:${ctx.id}:body`,
	getScrollAreaId: (ctx: Scope) =>
		ctx.ids?.scrollArea ?? `tooltip:${ctx.id}:scroll-area`,
	getScrollAreaViewportId: (ctx: Scope) =>
		ctx.ids?.scrollAreaViewport ?? `tooltip:${ctx.id}:scroll-area-viewport`
}

export type TooltipUserProps = UserProps<Machine>

type TooltipApi<T extends PropTypes = PropTypes> = Api<T> & {
	getBodyProps: () => T['element']
	getScrollAreaProps: () => T['element']
	getScrollAreaViewportProps: () => T['element']
}
export type UseTooltipReturn<T extends PropTypes = PropTypes> = TooltipApi<T>

export type UseTooltipProps = Omit<Props, 'id'> & { id?: string }

export const propKeys: (keyof UseTooltipProps)[] = baseProps

export type PropsWithDefault = DefaultPropKeys<Machine>

const defaultPropKeys: PropsWithDefault[] = [
	'closeDelay',
	'closeOnClick',
	'closeOnEscape',
	'closeOnPointerDown',
	'closeOnScroll',
	'id',
	'interactive',
	'openDelay',
	'positioning'
]

export const useTooltip = (props: UseTooltipProps): UseTooltipReturn => {
	const generatedId = useId()

	const {
		id = generatedId,
		interactive = true,
		positioning: userPositioning,
		...useTooltipProps
	} = props

	const positioning: PositioningOptions = {
		placement: 'top',
		gutter: 8,
		overflowPadding: 8,
		arrowPadding: 0,
		...userPositioning
	}

	const [defaultProps, machineProps] =
		createSplitProps<Pick<UseTooltipProps, PropsWithDefault>>(defaultPropKeys)(
			useTooltipProps
		)

	const defaults = removeUndefinedProps(defaultProps)

	const service = useMachine(machine, {
		id,
		interactive,
		positioning,
		...machineProps,
		...defaults
	})

	const getBodyProps = () =>
		normalizeProps.element({
			...parts.body.attrs,
			id: dom.getBodyId(service.scope)
		})

	const getScrollAreaProps = () =>
		normalizeProps.element({
			...parts.scrollArea.attrs,
			id: dom.getScrollAreaId(service.scope)
		})

	const getScrollAreaViewportProps = () =>
		normalizeProps.element({
			...parts.scrollAreaViewport.attrs,
			id: dom.getScrollAreaViewportId(service.scope)
		})

	const api = connect(service, normalizeProps)

	return {
		...api,
		getBodyProps,
		getScrollAreaProps,
		getScrollAreaViewportProps
	}
}
