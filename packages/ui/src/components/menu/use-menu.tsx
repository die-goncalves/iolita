import { connect, type PositioningOptions } from '@zag-js/menu'
import { normalizeProps, useMachine } from '@zag-js/react'
import { createSplitProps } from '@zag-js/utils'
import { useId } from 'react'
import { removeUndefinedProps } from '../../utils/remove-undefined-props'
import { parts } from './menu.anatomy'
import * as dom from './menu.dom'
import { machine } from './menu.machine'
import { defaultPropKeys } from './menu.props'
import type {
	PropsWithDefault,
	UseMenuProps,
	UseMenuReturn
} from './menu.types'

export const useMenu = (props: UseMenuProps): UseMenuReturn => {
	const generatedId = useId()

	const {
		id = generatedId,
		positioning: userPositioning,
		...useMenuProps
	} = props

	const positioning: PositioningOptions = {
		placement: 'top',
		gutter: 8,
		overflowPadding: 8,
		arrowPadding: 0,
		...userPositioning
	}

	const [defaultProps, machineProps] =
		createSplitProps<Pick<UseMenuProps, PropsWithDefault>>(defaultPropKeys)(
			useMenuProps
		)

	const defaults = removeUndefinedProps(defaultProps)

	const service = useMachine(machine, {
		id,
		positioning,
		...machineProps,
		...defaults
	})

	const getSurfaceProps = () =>
		normalizeProps.element({
			...parts.surface.attrs,
			id: dom.getSurfaceId(service.scope)
		})

	const api = connect(service, normalizeProps)

	return { api: { ...api, getSurfaceProps }, service }
}
