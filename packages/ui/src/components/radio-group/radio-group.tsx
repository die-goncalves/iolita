import { cx } from '@iolita/styled-system/css'
import {
	type RadioGroupVariantProps,
	radioGroup
} from '@iolita/styled-system/recipes'
import type { Api } from '@zag-js/radio-group'
import * as zRadioGroup from '@zag-js/radio-group'
import { mergeProps, type PropTypes } from '@zag-js/react'
import { createSplitProps } from '@zag-js/utils'
import {
	type ComponentPropsWithoutRef,
	createContext,
	forwardRef,
	useContext,
	useLayoutEffect
} from 'react'
import { propKeys } from './radio-group.props'
import type {
	UseRadioGroupProps,
	UseRadioGroupReturn
} from './radio-group.types'
import { RadioGroupProvider, useRadioGroupContext } from './radio-group-context'
import { ItemIndicatorIcon } from './radio-group-icon'
import {
	RadioGroupStyleProvider,
	useRadioGroupStyleContext
} from './radio-group-style-context'
import { useRadioGroup } from './use-radio-group'

type RootInnerProps = ComponentPropsWithoutRef<'div'>
const RootInner = forwardRef<HTMLDivElement, RootInnerProps>(
	(props, forwardedRef) => {
		const { getRootProps } = useRadioGroupContext()
		const { className, ...mergedProps } = mergeProps(getRootProps(), props)
		const { root } = useRadioGroupStyleContext()
		const mergedClassName = cx(root, className)

		return (
			<div {...mergedProps} className={mergedClassName} ref={forwardedRef} />
		)
	}
)

type RootProviderProps<T extends PropTypes = PropTypes> =
	ComponentPropsWithoutRef<'div'> &
		RadioGroupVariantProps & {
			value: UseRadioGroupReturn<T>
		}
export const RootProvider = forwardRef<HTMLDivElement, RootProviderProps>(
	({ value, ...props }, forwardedRef) => {
		const [variantProps, rootInnerProps] = radioGroup.splitVariantProps(props)
		const style = radioGroup(variantProps)

		return (
			<RadioGroupProvider value={value}>
				<RadioGroupStyleProvider value={style}>
					<RootInner {...rootInnerProps} ref={forwardedRef} />
				</RadioGroupStyleProvider>
			</RadioGroupProvider>
		)
	}
)
RootProvider.displayName = 'RadioGroup.RootProvider'

type RootProps = Omit<
	ComponentPropsWithoutRef<'div'>,
	keyof UseRadioGroupProps
> &
	UseRadioGroupProps &
	RadioGroupVariantProps
export const Root = forwardRef<HTMLDivElement, RootProps>(
	(props, forwardedRef) => {
		const [radioGroupProps, restProps] =
			createSplitProps<UseRadioGroupProps>(propKeys)(props)
		const [variantProps, rootInnerProps] =
			radioGroup.splitVariantProps(restProps)
		const api = useRadioGroup(radioGroupProps)
		const style = radioGroup(variantProps)

		return (
			<RadioGroupProvider value={api}>
				<RadioGroupStyleProvider value={style}>
					<RootInner {...rootInnerProps} ref={forwardedRef} />
				</RadioGroupStyleProvider>
			</RadioGroupProvider>
		)
	}
)
Root.displayName = 'RadioGroup.Root'

type LabelProps = ComponentPropsWithoutRef<'div'>
export const Label = forwardRef<HTMLDivElement, LabelProps>(
	(props, forwardedRef) => {
		const { getLabelProps } = useRadioGroupContext()
		const { className, ...mergedProps } = mergeProps(getLabelProps(), props)
		const { label } = useRadioGroupStyleContext()
		const mergedClassName = cx(label, className)

		return (
			<div {...mergedProps} className={mergedClassName} ref={forwardedRef} />
		)
	}
)
Label.displayName = 'RadioGroup.Label'

type ItemStateContextData = ReturnType<Api<PropTypes>['getItemState']> & {
	value: string
}
const ItemStateContext = createContext({} as ItemStateContextData)

type ItemProps = ComponentPropsWithoutRef<'label'> & zRadioGroup.ItemProps
export const Item = forwardRef<HTMLLabelElement, ItemProps>(
	({ children, ...props }, forwardedRef) => {
		const [itemProps, restProps] = zRadioGroup.splitItemProps(props)
		const { getItemProps, getItemState } = useRadioGroupContext()
		const { className, ...mergedProps } = mergeProps(
			getItemProps(itemProps),
			restProps
		)
		const { item } = useRadioGroupStyleContext()
		const mergedClassName = cx(item, className)
		const itemState = getItemState(itemProps)

		return (
			// biome-ignore lint/a11y/noLabelWithoutControl: label component, input is provided by the consumer
			<label {...mergedProps} className={mergedClassName} ref={forwardedRef}>
				<ItemStateContext.Provider value={itemState}>
					{children}
				</ItemStateContext.Provider>
			</label>
		)
	}
)
Item.displayName = 'RadioGroup.Item'

type ItemControlProps = ComponentPropsWithoutRef<'div'>
export const ItemControl = forwardRef<HTMLDivElement, ItemControlProps>(
	(props, forwardedRef) => {
		const { getItemControlProps } = useRadioGroupContext()
		const { disabled, invalid, value } = useContext(ItemStateContext)
		const { className, ...mergedProps } = mergeProps(
			getItemControlProps({ disabled, invalid, value }),
			props
		)
		const { itemControl } = useRadioGroupStyleContext()
		const mergedClassName = cx(itemControl, className)

		return (
			<div {...mergedProps} className={mergedClassName} ref={forwardedRef} />
		)
	}
)
ItemControl.displayName = 'RadioGroup.ItemControl'

type ItemIndicatorProps = ComponentPropsWithoutRef<'div'>
export const ItemIndicator = forwardRef<HTMLDivElement, ItemIndicatorProps>(
	(props, forwardedRef) => {
		const { getItemIndicatorProps } = useRadioGroupContext()
		const { disabled, invalid, value } = useContext(ItemStateContext)
		const { className, ...mergedProps } = mergeProps(
			getItemIndicatorProps({ disabled, invalid, value }),
			props
		)
		const { itemIndicator } = useRadioGroupStyleContext()
		const mergedClassName = cx(itemIndicator, className)

		return (
			<div {...mergedProps} className={mergedClassName} ref={forwardedRef}>
				<ItemIndicatorIcon />
			</div>
		)
	}
)
ItemIndicator.displayName = 'RadioGroup.ItemIndicator'

type ItemTextProps = ComponentPropsWithoutRef<'div'>
export const ItemText = forwardRef<HTMLDivElement, ItemTextProps>(
	(props, forwardedRef) => {
		const { getItemTextProps } = useRadioGroupContext()
		const { disabled, invalid, value } = useContext(ItemStateContext)
		const { className, ...mergedProps } = mergeProps(
			getItemTextProps({ disabled, invalid, value }),
			props
		)
		const { itemText } = useRadioGroupStyleContext()
		const mergedClassName = cx(itemText, className)

		return (
			<div {...mergedProps} className={mergedClassName} ref={forwardedRef} />
		)
	}
)
ItemText.displayName = 'RadioGroup.ItemText'

type ItemHiddenInputProps = ComponentPropsWithoutRef<'input'>
export const ItemHiddenInput = forwardRef<
	HTMLInputElement,
	ItemHiddenInputProps
>((props, forwardedRef) => {
	const { getItemHiddenInputProps } = useRadioGroupContext()
	const { disabled, invalid, value } = useContext(ItemStateContext)

	const mergedProps = mergeProps(
		getItemHiddenInputProps({ disabled, invalid, value }),
		props
	)

	return <input {...mergedProps} ref={forwardedRef} />
})
ItemHiddenInput.displayName = 'RadioGroup.ItemHiddenInput'

type SupportingTextProps = ComponentPropsWithoutRef<'div'>
export const SupportingText = forwardRef<HTMLDivElement, SupportingTextProps>(
	(props, forwardedRef) => {
		const { getSupportingTextProps, register } = useRadioGroupContext()
		const { className, ...mergedProps } = mergeProps(
			getSupportingTextProps(),
			props
		)
		const { supportingText } = useRadioGroupStyleContext()
		const mergedClassName = cx(supportingText, className)

		useLayoutEffect(() => register.supportingText(), [register])

		return (
			<div {...mergedProps} className={mergedClassName} ref={forwardedRef} />
		)
	}
)
SupportingText.displayName = 'RadioGroup.SupportingText'

type ErrorTextProps = ComponentPropsWithoutRef<'p'>
export const ErrorText = forwardRef<HTMLParagraphElement, ErrorTextProps>(
	(props, forwardedRef) => {
		const { getErrorTextProps, invalid, register } = useRadioGroupContext()
		const { className, ...mergedProps } = mergeProps(getErrorTextProps(), props)
		const { errorText } = useRadioGroupStyleContext()
		const mergedClassName = cx(errorText, className)

		useLayoutEffect(() => register.errorText(), [register])

		return invalid ? (
			<p
				role="alert"
				{...mergedProps}
				className={mergedClassName}
				ref={forwardedRef}
			/>
		) : null
	}
)
ErrorText.displayName = 'RadioGroup.ErrorText'
