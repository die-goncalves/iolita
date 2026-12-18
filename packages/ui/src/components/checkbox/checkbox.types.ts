import type { Api, Machine, Props } from '@zag-js/checkbox'
import type { PropTypes } from '@zag-js/react'
import type { EffectCallback } from 'react'
import type { DefaultPropKeys } from '../../types/infer-types'

export type PropsWithDefault = DefaultPropKeys<Machine>

type CheckboxApi<T extends PropTypes = PropTypes> = Api<T> & {
	invalid: boolean | undefined
	value: string
}

export type UseCheckboxProps = Omit<Props, 'id'> & { id?: string }

export type UseCheckboxReturn<T extends PropTypes = PropTypes> = CheckboxApi<T>

export type ElementIds = {
	group?: string | undefined
	groupLabel?: string | undefined
	groupSupportingText?: string | undefined
	groupErrorText?: string | undefined
}

export type ItemProps = {
	value?: string | undefined
	disabled?: boolean | undefined
	invalid?: boolean | undefined
}

export type GetItemPropsReturn = Pick<
	Props,
	'checked' | 'disabled' | 'invalid' | 'name' | 'onCheckedChange' | 'readOnly'
>

export type CheckboxGroupProps = {
	id: string
	ids?: ElementIds | undefined
	value?: string[] | undefined
	defaultValue?: string[] | undefined
	name?: string | undefined
	form?: string | undefined
	disabled?: boolean | undefined
	invalid?: boolean | undefined
	required?: boolean | undefined
	readOnly?: boolean | undefined
	onValueChange?: ((value: string[]) => void) | undefined
	getRootNode?: (() => ShadowRoot | Document | Node) | undefined
}

export type UseCheckboxGroupProps = Omit<CheckboxGroupProps, 'id'> & {
	id?: string
}

export type UseCheckboxGroupReturn = {
	hasGroupLabel: boolean
	groupDescribedBy: string | undefined
	disabled?: boolean | undefined
	invalid?: boolean | undefined
	required?: boolean | undefined
	getGroupProps: () => Omit<React.HTMLAttributes<HTMLElement>, 'ref'>
	getGroupLabelProps: () => Omit<React.HTMLAttributes<HTMLElement>, 'ref'>
	getGroupSupportingTextProps: () => Omit<
		React.HTMLAttributes<HTMLElement>,
		'ref'
	>
	getGroupErrorTextProps: () => Omit<React.HTMLAttributes<HTMLElement>, 'ref'>
	getItemProps: (props: ItemProps) => GetItemPropsReturn
	register: {
		groupErrorText: EffectCallback
		groupLabel: EffectCallback
		groupSupportingText: EffectCallback
	}
}
