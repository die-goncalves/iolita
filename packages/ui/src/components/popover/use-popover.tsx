import {
	type Api,
	props as baseProps,
	connect,
	type Machine,
	machine,
	type PositioningOptions,
	type Props
} from '@zag-js/popover'
import { normalizeProps, useMachine } from '@zag-js/react'
import { createSplitProps } from '@zag-js/utils'
import { useId } from 'react'
import type { DefaultPropKeys, UserProps } from '../../types/infer-types'
import { removeUndefinedProps } from '../../utils/remove-undefined-props'

export type PopoverUserProps = UserProps<Machine>

export type UsePopoverReturn = Api

export type UsePopoverProps = Omit<Props, 'id'> & { id?: string }

export const propKeys: (keyof UsePopoverProps)[] = baseProps

export type PropsWithDefault = DefaultPropKeys<Machine>

const defaultPropKeys: PropsWithDefault[] = [
	'autoFocus',
	'closeOnEscape',
	'closeOnInteractOutside',
	'modal',
	'portalled',
	'positioning',
	'restoreFocus'
]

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
