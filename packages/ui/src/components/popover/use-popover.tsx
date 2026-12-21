import { connect, machine, type PositioningOptions } from '@zag-js/popover'
import { normalizeProps, useMachine } from '@zag-js/react'
import { createSplitProps } from '@zag-js/utils'
import { useId } from 'react'
import { removeUndefinedProps } from '../../utils/remove-undefined-props'
import { defaultPropKeys } from './popover.props'
import type {
	PropsWithDefault,
	UsePopoverProps,
	UsePopoverReturn
} from './popover.types'

export function usePopover(props: UsePopoverProps): UsePopoverReturn {
	const generatedId = useId()

	const {
		id = generatedId,
		positioning: userPositioning,
		...usePopoverProps
	} = props

	const positioning: PositioningOptions = {
		placement: 'top',
		gutter: 8,
		overflowPadding: 8,
		arrowPadding: 0,
		...userPositioning
	}

	const [defaultProps, machineProps] =
		createSplitProps<Pick<UsePopoverProps, PropsWithDefault>>(defaultPropKeys)(
			usePopoverProps
		)

	const defaults = removeUndefinedProps(defaultProps)

	const service = useMachine(machine, {
		id,
		positioning,
		...machineProps,
		...defaults
	})

	return connect(service, normalizeProps)
}
