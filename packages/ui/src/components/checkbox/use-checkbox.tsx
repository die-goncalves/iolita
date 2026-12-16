import {
	type Api,
	props as baseProps,
	connect,
	type Machine,
	machine,
	type Props
} from '@zag-js/checkbox'
import {
	mergeProps,
	normalizeProps,
	type PropTypes,
	useMachine
} from '@zag-js/react'
import { createSplitProps } from '@zag-js/utils'
import { useId } from 'react'
import type { DefaultPropKeys, UserProps } from '../../types/infer-types'
import { removeUndefinedProps } from '../../utils/remove-undefined-props'
import { useCheckboxGroupContext } from './checkbox-group-context'

export type CheckboxUserProps = UserProps<Machine>

type CheckboxApi<T extends PropTypes = PropTypes> = Api<T> & {
	invalid: boolean | undefined
	value: string
}

export type UseCheckboxReturn<T extends PropTypes = PropTypes> = CheckboxApi<T>

export type UseCheckboxProps = Omit<Props, 'id'> & { id?: string }

export const propKeys: (keyof UseCheckboxProps)[] = baseProps

export type PropsWithDefault = DefaultPropKeys<Machine>

const defaultPropKeys: PropsWithDefault[] = ['value']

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
