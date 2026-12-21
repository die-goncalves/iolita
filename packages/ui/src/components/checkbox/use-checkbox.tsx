import { connect, machine } from '@zag-js/checkbox'
import {
	mergeProps,
	normalizeProps,
	type PropTypes,
	useMachine
} from '@zag-js/react'
import { createSplitProps } from '@zag-js/utils'
import { useId } from 'react'
import { removeUndefinedProps } from '../../utils/remove-undefined-props'
import { defaultPropKeys } from './checkbox.props'
import type {
	PropsWithDefault,
	UseCheckboxProps,
	UseCheckboxReturn
} from './checkbox.types'
import { useCheckboxGroupContext } from './checkbox-group-context'

export function useCheckbox<T extends PropTypes = PropTypes>(
	props: UseCheckboxProps
): UseCheckboxReturn<T> {
	const group = useCheckboxGroupContext()

	const generatedId = useId()

	const { id = generatedId, ...useCheckboxProps } = props

	const [defaultProps, restProps] =
		createSplitProps<Pick<UseCheckboxProps, PropsWithDefault>>(defaultPropKeys)(
			useCheckboxProps
		)

	const defaults = removeUndefinedProps(defaultProps)

	const groupProps = group?.getItemProps(props) ?? {}

	const machineProps = mergeProps(groupProps, restProps)

	const service = useMachine(machine, { id, ...machineProps, ...defaults })

	const api = connect(service, normalizeProps)

	const hasGroupLabel = group?.hasGroupLabel
	const groupDescribedBy = group?.groupDescribedBy
	const describedby =
		[!hasGroupLabel && groupDescribedBy].filter(Boolean).join(' ') || undefined

	const getHiddenInputProps = () => ({
		...api.getHiddenInputProps(),
		'aria-describedby': describedby
	})

	return {
		...api,
		getHiddenInputProps,
		invalid: service.prop('invalid'),
		value: service.prop('value')
	}
}
