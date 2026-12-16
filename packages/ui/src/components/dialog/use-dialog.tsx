import type { Scope } from '@zag-js/core'
import {
	type Api,
	anatomy,
	props as baseProps,
	connect,
	type Machine,
	machine,
	type Props
} from '@zag-js/dialog'
import { normalizeProps, type PropTypes, useMachine } from '@zag-js/react'
import { createSplitProps } from '@zag-js/utils'
import { useId } from 'react'
import type { DefaultPropKeys, UserProps } from '../../types/infer-types'
import { removeUndefinedProps } from '../../utils/remove-undefined-props'

declare module '@zag-js/dialog' {
	export interface ElementIds {
		action?: string | undefined
		headline?: string | undefined
	}
}

const parts = anatomy.extendWith('action', 'headline').build()

export type Parts = keyof typeof parts

const dom = {
	getActionId: (ctx: Scope) => ctx.ids?.action ?? `dialog:${ctx.id}:action`,
	getHeadlineId: (ctx: Scope) =>
		ctx.ids?.headline ?? `dialog:${ctx.id}:headline`
}

export type DialogUserProps = UserProps<Machine>

export type DialogApi<T extends PropTypes = PropTypes> = Api<T> & {
	getActionProps: () => T['element']
	getHeadlineProps: () => T['element']
}

export type UseDialogReturn<T extends PropTypes = PropTypes> = DialogApi<T>

export type UseDialogProps = Omit<Props, 'id'> & { id?: string }

export const propKeys: (keyof UseDialogProps)[] = baseProps

export type PropsWithDefault = DefaultPropKeys<Machine>

const defaultPropKeys: PropsWithDefault[] = [
	'closeOnEscape',
	'closeOnInteractOutside',
	'initialFocusEl',
	'modal',
	'preventScroll',
	'restoreFocus',
	'role',
	'trapFocus'
]

export function useDialog<T extends PropTypes = PropTypes>(
	props: UseDialogProps
): UseDialogReturn<T> {
	const generatedId = useId()

	const { id = generatedId, ...useDialogProps } = props

	const [defaultProps, machineProps] =
		createSplitProps<Pick<UseDialogProps, PropsWithDefault>>(defaultPropKeys)(
			useDialogProps
		)

	const defaults = removeUndefinedProps(defaultProps)

	const service = useMachine(machine, { id, ...machineProps, ...defaults })

	const getActionProps = () =>
		normalizeProps.element({
			...parts.action.attrs,
			id: dom.getActionId(service.scope)
		})

	const getHeadlineProps = () =>
		normalizeProps.element({
			...parts.headline.attrs,
			id: dom.getHeadlineId(service.scope)
		})

	const api = connect(service, normalizeProps)

	return { ...api, getActionProps, getHeadlineProps }
}
