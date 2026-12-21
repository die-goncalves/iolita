import { normalizeProps, useMachine } from '@zag-js/react'
import { connect, machine, type PositioningOptions } from '@zag-js/tooltip'
import { createSplitProps } from '@zag-js/utils'
import { useId } from 'react'
import { removeUndefinedProps } from '../../utils/remove-undefined-props'
import { parts } from './tooltip.anatomy'
import * as dom from './tooltip.dom'
import { defaultPropKeys } from './tooltip.props'
import type {
	PropsWithDefault,
	UseTooltipProps,
	UseTooltipReturn
} from './tooltip.types'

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
