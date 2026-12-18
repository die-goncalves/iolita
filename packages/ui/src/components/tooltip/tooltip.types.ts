import type { PropTypes } from '@zag-js/react'
import type { Api, Machine, Props } from '@zag-js/tooltip'
import type { DefaultPropKeys } from '../../types/infer-types'

declare module '@zag-js/tooltip' {
	export interface ElementIds {
		body?: string | undefined
		scrollArea?: string | undefined
		scrollAreaViewport?: string | undefined
	}
}

export type PropsWithDefault = DefaultPropKeys<Machine>

export type TooltipApi<T extends PropTypes = PropTypes> = Api<T> & {
	getBodyProps: () => T['element']
	getScrollAreaProps: () => T['element']
	getScrollAreaViewportProps: () => T['element']
}

export type UseTooltipProps = Omit<Props, 'id'> & { id?: string }

export type UseTooltipReturn<T extends PropTypes = PropTypes> = TooltipApi<T>
