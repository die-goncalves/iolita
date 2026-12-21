import type { Api, Machine, Props } from '@zag-js/dialog'
import type { PropTypes } from '@zag-js/react'
import type { DefaultPropKeys } from '../../types/infer-types'

declare module '@zag-js/dialog' {
	export interface ElementIds {
		action?: string | undefined
		headline?: string | undefined
	}
}

export type PropsWithDefault = DefaultPropKeys<Machine>

export type DialogApi<T extends PropTypes = PropTypes> = Api<T> & {
	getActionProps: () => T['element']
	getHeadlineProps: () => T['element']
}

export type UseDialogProps = Omit<Props, 'id'> & { id?: string }

export type UseDialogReturn<T extends PropTypes = PropTypes> = DialogApi<T>
