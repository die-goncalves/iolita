import { connect, machine } from '@zag-js/dialog'
import { normalizeProps, type PropTypes, useMachine } from '@zag-js/react'
import { createSplitProps } from '@zag-js/utils'
import { useId } from 'react'
import { removeUndefinedProps } from '../../utils/remove-undefined-props'
import { parts } from './dialog.anatomy'
import * as dom from './dialog.dom'
import { defaultPropKeys } from './dialog.props'
import type {
	PropsWithDefault,
	UseDialogProps,
	UseDialogReturn
} from './dialog.types'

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
