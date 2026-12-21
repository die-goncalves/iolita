import { cx } from '@iolita/styled-system/css'
import {
	type CheckboxVariantProps,
	checkbox
} from '@iolita/styled-system/recipes'
import { mergeProps } from '@zag-js/react'
import { createSplitProps } from '@zag-js/utils'
import {
	type ComponentPropsWithoutRef,
	forwardRef,
	useLayoutEffect
} from 'react'
import { Slot } from '../../utils/slot'
import { groupPropKeys, propKeys } from './checkbox.props'
import type {
	UseCheckboxGroupProps,
	UseCheckboxProps,
	UseCheckboxReturn
} from './checkbox.types'
import { CheckboxProvider, useCheckboxContext } from './checkbox-context'
import {
	CheckboxGroupProvider,
	useCheckboxGroupContext
} from './checkbox-group-context'
import { IndicatorIcon } from './checkbox-icon'
import {
	CheckboxStyleProvider,
	useCheckboxStyleContext
} from './checkbox-style-context'
import { useCheckbox } from './use-checkbox'
import { useCheckboxGroup } from './use-checkbox-group'

type RootInnerProps = ComponentPropsWithoutRef<'label'>
const RootInner = forwardRef<HTMLLabelElement, RootInnerProps>(
	(props, forwardedRef) => {
		const { getRootProps } = useCheckboxContext()
		const { className, ...mergedProps } = mergeProps(getRootProps(), props)
		const { root } = useCheckboxStyleContext()
		const mergedClassName = cx(root, className)

		return (
			// biome-ignore lint/a11y/noLabelWithoutControl: label component, input is provided by the consumer
			<label {...mergedProps} className={mergedClassName} ref={forwardedRef} />
		)
	}
)

type RootProviderProps = ComponentPropsWithoutRef<'label'> &
	CheckboxVariantProps & {
		value: UseCheckboxReturn
	}
export const RootProvider = forwardRef<HTMLLabelElement, RootProviderProps>(
	({ value, ...props }, forwardedRef) => {
		const [variantProps, rootInnerProps] = checkbox.splitVariantProps(props)
		const style = checkbox(variantProps)

		return (
			<CheckboxProvider value={value}>
				<CheckboxStyleProvider value={style}>
					<RootInner {...rootInnerProps} ref={forwardedRef} />
				</CheckboxStyleProvider>
			</CheckboxProvider>
		)
	}
)
RootProvider.displayName = 'Checkbox.RootProvider'

type RootProps = Omit<
	ComponentPropsWithoutRef<'label'>,
	keyof UseCheckboxProps
> &
	UseCheckboxProps &
	CheckboxVariantProps
export const Root = forwardRef<HTMLLabelElement, RootProps>(
	(props, forwardedRef) => {
		const [checkboxProps, restProps] =
			createSplitProps<UseCheckboxProps>(propKeys)(props)
		const [variantProps, rootInnerProps] = checkbox.splitVariantProps(restProps)
		const api = useCheckbox(checkboxProps)
		const style = checkbox(variantProps)

		return (
			<CheckboxProvider value={api}>
				<CheckboxStyleProvider value={style}>
					<RootInner {...rootInnerProps} ref={forwardedRef} />
				</CheckboxStyleProvider>
			</CheckboxProvider>
		)
	}
)
Root.displayName = 'Checkbox.Root'

type ControlProps = ComponentPropsWithoutRef<'div'>
export const Control = forwardRef<HTMLDivElement, ControlProps>(
	(props, forwardedRef) => {
		const { getControlProps } = useCheckboxContext()
		const { className, ...mergedProps } = mergeProps(getControlProps(), props)
		const { control } = useCheckboxStyleContext()
		const mergedClassName = cx(control, className)

		return (
			<div {...mergedProps} className={mergedClassName} ref={forwardedRef} />
		)
	}
)
Control.displayName = 'Checkbox.Control'

type IndicatorProps = ComponentPropsWithoutRef<'div'>
export const Indicator = forwardRef<HTMLDivElement, IndicatorProps>(
	(props, forwardedRef) => {
		const { getIndicatorProps } = useCheckboxContext()
		const { style, hidden, ...rest } = getIndicatorProps()
		const { className, ...mergedProps } = mergeProps(rest, props)
		const { indicator } = useCheckboxStyleContext()
		const mergedClassName = cx(indicator, className)

		return (
			<div {...mergedProps} className={mergedClassName} ref={forwardedRef}>
				<IndicatorIcon />
			</div>
		)
	}
)
Indicator.displayName = 'Checkbox.Indicator'

type LabelProps = ComponentPropsWithoutRef<'span'>
export const Label = forwardRef<HTMLSpanElement, LabelProps>(
	(props, forwardedRef) => {
		const { getLabelProps } = useCheckboxContext()
		const { className, ...mergedProps } = mergeProps(getLabelProps(), props)
		const { label } = useCheckboxStyleContext()
		const mergedClassName = cx(label, className)

		return (
			<span {...mergedProps} className={mergedClassName} ref={forwardedRef} />
		)
	}
)
Label.displayName = 'Checkbox.Label'

type HiddenInputProps = ComponentPropsWithoutRef<'input'>
export const HiddenInput = forwardRef<HTMLInputElement, HiddenInputProps>(
	(props, forwardedRef) => {
		const { getHiddenInputProps } = useCheckboxContext()
		const mergedProps = mergeProps(getHiddenInputProps(), props)

		return <input {...mergedProps} ref={forwardedRef} />
	}
)
HiddenInput.displayName = 'Checkbox.HiddenInput'

type GroupProps = Omit<
	ComponentPropsWithoutRef<'div'>,
	keyof UseCheckboxGroupProps
> &
	UseCheckboxGroupProps
export const Group = forwardRef<HTMLDivElement, GroupProps>(
	(props, forwardedRef) => {
		const [groupProps, restProps] =
			createSplitProps<UseCheckboxGroupProps>(groupPropKeys)(props)
		const group = useCheckboxGroup(groupProps)
		const mergedProps = mergeProps(group.getGroupProps(), restProps)

		return (
			<CheckboxGroupProvider value={group}>
				<div {...mergedProps} ref={forwardedRef} />
			</CheckboxGroupProvider>
		)
	}
)
Group.displayName = 'Checkbox.Group'

type GroupLabelProps = ComponentPropsWithoutRef<'div'>
export const GroupLabel = forwardRef<HTMLDivElement, GroupLabelProps>(
	(props, forwardedRef) => {
		const group = useCheckboxGroupContext()
		if (!group)
			throw new Error(
				'Checkbox.GroupLabel must be used within <Checkbox.Group />'
			)

		const mergedProps = mergeProps(group.getGroupLabelProps(), props)

		useLayoutEffect(() => group.register.groupLabel(), [group.register])

		return <div {...mergedProps} ref={forwardedRef} />
	}
)
GroupLabel.displayName = 'Checkbox.GroupLabel'

type GroupSupportingTextProps = ComponentPropsWithoutRef<'span'> & {
	asChild?: boolean
}
export const GroupSupportingText = forwardRef<
	HTMLDivElement,
	GroupSupportingTextProps
>(({ asChild, ...props }, forwardedRef) => {
	const group = useCheckboxGroupContext()
	if (!group)
		throw new Error(
			'Checkbox.GroupSupportingText must be used within <Checkbox.Group />'
		)

	const mergedProps = mergeProps(group.getGroupSupportingTextProps(), props)

	useLayoutEffect(() => group.register.groupSupportingText(), [group.register])

	const Component = asChild ? Slot : 'span'

	return <Component {...mergedProps} ref={forwardedRef} />
})
GroupSupportingText.displayName = 'Checkbox.GroupSupportingText'

type GroupErrorTextProps = ComponentPropsWithoutRef<'span'>
export const GroupErrorText = forwardRef<HTMLSpanElement, GroupErrorTextProps>(
	(props, forwardedRef) => {
		const group = useCheckboxGroupContext()
		if (!group)
			throw new Error(
				'Checkbox.GroupErrorText must be used within <Checkbox.Group />'
			)

		const mergedProps = mergeProps(group.getGroupErrorTextProps(), props)

		useLayoutEffect(() => group.register.groupErrorText(), [group.register])

		return group.invalid ? (
			<span role="alert" {...mergedProps} ref={forwardedRef} />
		) : null
	}
)
GroupErrorText.displayName = 'Checkbox.GroupErrorText'
