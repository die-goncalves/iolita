import { cx } from '@iolita/styled-system/css'
import { type SelectVariantProps, select } from '@iolita/styled-system/recipes'
import { mergeProps } from '@zag-js/react'
import * as zSelect from '@zag-js/select'
import { createSplitProps } from '@zag-js/utils'
import {
	type ComponentPropsWithoutRef,
	type ForwardedRef,
	forwardRef,
	type ReactElement,
	type ReactNode,
	type Ref,
	useId,
	useLayoutEffect
} from 'react'
import { SelectProvider, useSelectContext } from './select-context'
import { SelectItemContext, useSelectItemContext } from './select-item-context'
import {
	SelectItemGroupContext,
	useSelectItemGroupContext
} from './select-item-group-context'
import { SelectItemStateContext } from './select-item-state-context'
import {
	SelectStyleProvider,
	useSelectStyleContext
} from './select-style-context'
import {
	propKeys,
	type UseSelectProps,
	type UseSelectReturn,
	useSelect
} from './use-select'

type RootInnerProps = ComponentPropsWithoutRef<'div'>
const RootInner = forwardRef<HTMLDivElement, RootInnerProps>(
	(props, forwardedRef) => {
		const { getRootProps } = useSelectContext()
		const { className, ...mergedProps } = mergeProps(getRootProps(), props)
		const { root } = useSelectStyleContext()
		const mergedClassName = cx(root, className)

		return (
			<div {...mergedProps} className={mergedClassName} ref={forwardedRef} />
		)
	}
)
RootInner.displayName = 'Select.RootInner'

type RootProviderProps<
	T extends zSelect.CollectionItem = zSelect.CollectionItem
> = ComponentPropsWithoutRef<'div'> &
	SelectVariantProps & {
		value: UseSelectReturn<T>
	}
const RootProviderImpl = <T extends zSelect.CollectionItem>(
	{ value, ...props }: RootProviderProps<T>,
	forwardedRef: ForwardedRef<HTMLDivElement>
) => {
	const [variantProps, rootInnerProps] = select.splitVariantProps(props)
	const style = select(variantProps)

	return (
		<SelectProvider value={value}>
			<SelectStyleProvider value={style}>
				<RootInner {...rootInnerProps} ref={forwardedRef} />
			</SelectStyleProvider>
		</SelectProvider>
	)
}

const RootProviderForwardRef = forwardRef(RootProviderImpl)
RootProviderForwardRef.displayName = 'Select.RootProvider'

export const RootProvider = RootProviderForwardRef as <
	T extends zSelect.CollectionItem = zSelect.CollectionItem
>(
	props: RootProviderProps<T> & { ref?: Ref<HTMLDivElement> }
) => ReactElement

type RootProps<T extends zSelect.CollectionItem = zSelect.CollectionItem> =
	Omit<ComponentPropsWithoutRef<'div'>, keyof UseSelectProps<T> | 'children'> &
		UseSelectProps<T> &
		SelectVariantProps & {
			children?: ReactNode | (({ open }: { open: boolean }) => ReactNode)
		}
const RootImpl = <T extends zSelect.CollectionItem>(
	{ children, ...props }: RootProps<T>,
	forwardedRef: ForwardedRef<HTMLDivElement>
) => {
	const [selectProps, restProps] =
		createSplitProps<UseSelectProps<T>>(propKeys)(props)
	const [variantProps, rootInnerProps] = select.splitVariantProps(restProps)
	const api = useSelect(selectProps)
	const style = select(variantProps)

	return (
		<SelectProvider value={api}>
			<SelectStyleProvider value={style}>
				<RootInner {...rootInnerProps} ref={forwardedRef}>
					{typeof children === 'function'
						? children({ open: api.open })
						: children}
				</RootInner>
			</SelectStyleProvider>
		</SelectProvider>
	)
}

const RootForwardRef = forwardRef(RootImpl)
RootForwardRef.displayName = 'Select.Root'

export const Root = RootForwardRef as <
	T extends zSelect.CollectionItem = zSelect.CollectionItem
>(
	props: RootProps<T> & { ref?: Ref<HTMLDivElement> }
) => ReactElement

type ControlProps = ComponentPropsWithoutRef<'div'>
export const Control = forwardRef<HTMLDivElement, ControlProps>(
	(props, forwardedRef) => {
		const { getControlProps } = useSelectContext()
		const { className, ...mergedProps } = mergeProps(getControlProps(), props)
		const { control } = useSelectStyleContext()
		const mergedClassName = cx(control, className)

		return (
			<div {...mergedProps} className={mergedClassName} ref={forwardedRef} />
		)
	}
)
Control.displayName = 'Select.Control'

type LabelProps = ComponentPropsWithoutRef<'label'>
export const Label = forwardRef<HTMLLabelElement, LabelProps>(
	(props, forwardedRef) => {
		const { getLabelProps } = useSelectContext()
		const { className, ...mergedProps } = mergeProps(getLabelProps(), props)
		const { label } = useSelectStyleContext()
		const mergedClassName = cx(label, className)

		return (
			// biome-ignore lint/a11y/noLabelWithoutControl: label component, select is provided by the consumer
			<label {...mergedProps} className={mergedClassName} ref={forwardedRef} />
		)
	}
)
Label.displayName = 'Select.Label'

type TriggerProps = ComponentPropsWithoutRef<'button'>
export const Trigger = forwardRef<HTMLButtonElement, TriggerProps>(
	(props, forwardedRef) => {
		const { getTriggerProps } = useSelectContext()
		const { className, ...mergedProps } = mergeProps(getTriggerProps(), props)
		const { trigger } = useSelectStyleContext()
		const mergedClassName = cx(trigger, className)

		return (
			<button {...mergedProps} className={mergedClassName} ref={forwardedRef} />
		)
	}
)
Trigger.displayName = 'Select.Trigger'

type ValueTextProps = ComponentPropsWithoutRef<'span'> & {
	placeholder?: string
}
export const ValueText = forwardRef<HTMLSpanElement, ValueTextProps>(
	({ placeholder, ...props }, forwardedRef) => {
		const { getValueTextProps, valueAsString } = useSelectContext()
		const { className, ...mergedProps } = mergeProps(getValueTextProps(), props)
		const { valueText } = useSelectStyleContext()
		const mergedClassName = cx(valueText, className)

		return (
			<span {...mergedProps} className={mergedClassName} ref={forwardedRef}>
				{valueAsString || placeholder}
			</span>
		)
	}
)
ValueText.displayName = 'Select.ValueText'

type ClearTriggerProps = ComponentPropsWithoutRef<'button'>
export const ClearTrigger = forwardRef<HTMLButtonElement, ClearTriggerProps>(
	(props, forwardedRef) => {
		const { getClearTriggerProps } = useSelectContext()
		const { className, ...mergedProps } = mergeProps(
			getClearTriggerProps(),
			props
		)
		const { clearTrigger } = useSelectStyleContext()
		const mergedClassName = cx(clearTrigger, className)

		return (
			<button {...mergedProps} className={mergedClassName} ref={forwardedRef}>
				<svg
					xmlns="http://www.w3.org/2000/svg"
					viewBox="0 0 48 48"
					preserveAspectRatio="xMidYMid meet"
					aria-hidden="true"
					fill="currentColor"
				>
					<path d="M12.45,37.65l-2.1-2.1L21.9,24L10.35,12.45l2.1-2.1L24,21.9L35.55,10.35l2.1,2.1L26.1,24L37.65,35.55l-2.1,2.1L24,26.1L12.45,37.65Z" />
				</svg>
			</button>
		)
	}
)
ClearTrigger.displayName = 'Select.ClearTrigger'

type IndicatorProps = ComponentPropsWithoutRef<'div'>
export const Indicator = forwardRef<HTMLDivElement, IndicatorProps>(
	(props, forwardedRef) => {
		const { getIndicatorProps } = useSelectContext()
		const { className, ...mergedProps } = mergeProps(getIndicatorProps(), props)
		const { indicator } = useSelectStyleContext()
		const mergedClassName = cx(indicator, className)

		return (
			<div {...mergedProps} className={mergedClassName} ref={forwardedRef}>
				<svg
					xmlns="http://www.w3.org/2000/svg"
					viewBox="0 0 48 48"
					preserveAspectRatio="xMidYMid meet"
					aria-hidden="true"
					fill="currentColor"
				>
					<path d="M24,30.8l-12-12l2.15-2.15L24,26.5l9.85-9.85L36,18.8l-12,12Z" />
				</svg>
			</div>
		)
	}
)
Indicator.displayName = 'Select.Indicator'

type HiddenSelectProps = ComponentPropsWithoutRef<'select'>
export const HiddenSelect = forwardRef<HTMLSelectElement, HiddenSelectProps>(
	(props, forwardedRef) => {
		const { collection, getHiddenSelectProps } = useSelectContext()
		const mergedProps = mergeProps(getHiddenSelectProps(), props)

		return (
			<select {...mergedProps} ref={forwardedRef}>
				<option value="" />
				{collection.items.map(item => {
					const value = collection.getItemValue(item) ?? ''
					const disabled = collection.getItemDisabled(item)
					const text = collection.stringifyItem(item)

					return (
						<option key={value} value={value} disabled={disabled}>
							{text}
						</option>
					)
				})}
			</select>
		)
	}
)
HiddenSelect.displayName = 'Select.HiddenSelect'

type PositionerProps = ComponentPropsWithoutRef<'div'>
export const Positioner = forwardRef<HTMLDivElement, PositionerProps>(
	(props, forwardedRef) => {
		const { getPositionerProps } = useSelectContext()
		const { className, ...mergedProps } = mergeProps(
			getPositionerProps(),
			props
		)
		const { positioner } = useSelectStyleContext()
		const mergedClassName = cx(positioner, className)

		return (
			<div {...mergedProps} className={mergedClassName} ref={forwardedRef} />
		)
	}
)
Positioner.displayName = 'Select.Positioner'

type ContentProps = ComponentPropsWithoutRef<'div'>
export const Content = forwardRef<HTMLDivElement, ContentProps>(
	(props, forwardedRef) => {
		const { getContentProps } = useSelectContext()
		const { className, ...mergedProps } = mergeProps(getContentProps(), props)
		const { content } = useSelectStyleContext()
		const mergedClassName = cx(content, className)

		return (
			<div {...mergedProps} className={mergedClassName} ref={forwardedRef} />
		)
	}
)
Content.displayName = 'Select.Content'

type ListProps = ComponentPropsWithoutRef<'div'>
export const List = forwardRef<HTMLDivElement, ListProps>(
	(props, forwardedRef) => {
		const { getListProps } = useSelectContext()
		const { className, ...mergedProps } = mergeProps(getListProps(), props)
		const { list } = useSelectStyleContext()
		const mergedClassName = cx(list, className)

		return (
			<div {...mergedProps} className={mergedClassName} ref={forwardedRef} />
		)
	}
)
List.displayName = 'Select.List'

type ItemProps<T extends zSelect.CollectionItem = zSelect.CollectionItem> =
	Omit<ComponentPropsWithoutRef<'li'>, keyof zSelect.ItemProps<T>> &
		zSelect.ItemProps<T>
const ItemImpl = <T extends zSelect.CollectionItem>(
	{ children, ...props }: ItemProps<T>,
	forwardedRef: ForwardedRef<HTMLLIElement>
) => {
	const [itemProps, restProps] = createSplitProps<zSelect.ItemProps<T>>(
		zSelect.itemProps
	)(props)
	const { getItemProps, getItemState } = useSelectContext()
	const { className, ...mergedProps } = mergeProps(
		getItemProps(itemProps),
		restProps
	)
	const { item } = useSelectStyleContext()
	const mergedClassName = cx(item, className)
	const itemState = getItemState(itemProps)

	return (
		<li {...mergedProps} className={mergedClassName} ref={forwardedRef}>
			<SelectItemContext.Provider value={itemProps}>
				<SelectItemStateContext.Provider value={itemState}>
					{children}
				</SelectItemStateContext.Provider>
			</SelectItemContext.Provider>
		</li>
	)
}

const ItemForwardRef = forwardRef(ItemImpl)
ItemForwardRef.displayName = 'Select.Item'

export const Item = ItemForwardRef as <
	T extends zSelect.CollectionItem = zSelect.CollectionItem
>(
	props: ItemProps<T> & { ref?: Ref<HTMLLIElement> }
) => ReactElement

type ItemGroupProps = Omit<
	ComponentPropsWithoutRef<'div'>,
	keyof zSelect.ItemGroupProps
> &
	Partial<zSelect.ItemGroupProps>
export const ItemGroup = forwardRef<HTMLDivElement, ItemGroupProps>(
	({ children, ...props }, forwardedRef) => {
		const generatedId = useId()
		const { id = generatedId } = props
		const [itemGroupProps, restProps] =
			createSplitProps<zSelect.ItemGroupProps>(zSelect.itemGroupProps)({
				id,
				...props
			})
		const { getItemGroupProps } = useSelectContext()
		const { className, ...mergedProps } = mergeProps(
			getItemGroupProps(itemGroupProps),
			restProps
		)
		const { itemGroup } = useSelectStyleContext()
		const mergedClassName = cx(itemGroup, className)

		return (
			<div {...mergedProps} className={mergedClassName} ref={forwardedRef}>
				<SelectItemGroupContext.Provider value={itemGroupProps}>
					{children}
				</SelectItemGroupContext.Provider>
			</div>
		)
	}
)
ItemGroup.displayName = 'Select.ItemGroup'

type ItemGroupLabelProps = ComponentPropsWithoutRef<'div'>
export const ItemGroupLabel = forwardRef<HTMLDivElement, ItemGroupLabelProps>(
	(props, forwardedRef) => {
		const { getItemGroupLabelProps } = useSelectContext()
		const itemGroupProps = useSelectItemGroupContext()
		const { className, ...mergedProps } = mergeProps(
			getItemGroupLabelProps({ htmlFor: itemGroupProps.id }),
			props
		)
		const { itemGroupLabel } = useSelectStyleContext()
		const mergedClassName = cx(itemGroupLabel, className)

		return (
			<div {...mergedProps} className={mergedClassName} ref={forwardedRef} />
		)
	}
)
ItemGroupLabel.displayName = 'Select.ItemGroupLabel'

type ItemTextProps = ComponentPropsWithoutRef<'span'>
export const ItemText = forwardRef<HTMLSpanElement, ItemTextProps>(
	(props, forwardedRef) => {
		const { getItemTextProps } = useSelectContext()
		const itemProps = useSelectItemContext()
		const { className, ...mergedProps } = mergeProps(
			getItemTextProps(itemProps),
			props
		)
		const { itemText } = useSelectStyleContext()
		const mergedClassName = cx(itemText, className)

		return (
			<span {...mergedProps} className={mergedClassName} ref={forwardedRef} />
		)
	}
)
ItemText.displayName = 'Select.ItemText'

type ItemIndicatorProps = ComponentPropsWithoutRef<'div'>
export const ItemIndicator = forwardRef<HTMLDivElement, ItemIndicatorProps>(
	(props, forwardedRef) => {
		const { getItemIndicatorProps } = useSelectContext()
		const itemProps = useSelectItemContext()
		const { className, ...mergedProps } = mergeProps(
			getItemIndicatorProps(itemProps),
			props
		)
		const { itemIndicator } = useSelectStyleContext()
		const mergedClassName = cx(itemIndicator, className)

		return (
			<div {...mergedProps} className={mergedClassName} ref={forwardedRef}>
				<svg
					xmlns="http://www.w3.org/2000/svg"
					viewBox="0 0 48 48"
					preserveAspectRatio="xMidYMid meet"
					aria-hidden="true"
					fill="currentColor"
				>
					<path d="M18.9,35.7L7.7,24.5l2.15-2.15L18.9,31.4L38.1,12.2l2.15,2.15L18.9,35.7Z" />
				</svg>
			</div>
		)
	}
)
ItemIndicator.displayName = 'Select.ItemIndicator'

type SupportingTextProps = ComponentPropsWithoutRef<'div'>
export const SupportingText = forwardRef<HTMLDivElement, SupportingTextProps>(
	(props, forwardedRef) => {
		const { getSupportingTextProps, register } = useSelectContext()
		const { className, ...mergedProps } = mergeProps(
			getSupportingTextProps(),
			props
		)
		const { supportingText } = useSelectStyleContext()
		const mergedClassName = cx(supportingText, className)

		useLayoutEffect(() => register.supportingText(), [register])

		return (
			<div {...mergedProps} className={mergedClassName} ref={forwardedRef} />
		)
	}
)
SupportingText.displayName = 'Select.SupportingText'

type ErrorTextProps = ComponentPropsWithoutRef<'span'>
export const ErrorText = forwardRef<HTMLSpanElement, ErrorTextProps>(
	(props, forwardedRef) => {
		const { getErrorTextProps, invalid, register } = useSelectContext()
		const { className, ...mergedProps } = mergeProps(getErrorTextProps(), props)
		const { errorText } = useSelectStyleContext()
		const mergedClassName = cx(errorText, className)

		useLayoutEffect(() => {
			if (!invalid) return
			return register.errorText()
		}, [invalid, register])

		return invalid ? (
			<span
				role="alert"
				{...mergedProps}
				className={mergedClassName}
				ref={forwardedRef}
			/>
		) : null
	}
)
ErrorText.displayName = 'Select.ErrorText'
