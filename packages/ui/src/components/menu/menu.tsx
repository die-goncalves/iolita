import { cx } from '@iolita/styled-system/css'
import { type MenuVariantProps, menu } from '@iolita/styled-system/recipes'
import * as zMenu from '@zag-js/menu'
import { mergeProps } from '@zag-js/react'
import { createSplitProps } from '@zag-js/utils'
import {
	type ComponentPropsWithoutRef,
	forwardRef,
	type ReactNode,
	useCallback,
	useId
} from 'react'
import { Slot } from '../../utils/slot'
import { useEffectOnce } from '../../utils/use-effect-once'
import { propKeys } from './menu.props'
import type { UseMenuProps, UseMenuReturn } from './menu.types'
import { MenuProvider, useMenuContext } from './menu-context'
import {
	MenuItemGroupContext,
	useMenuItemGroupContext
} from './menu-item-group-context'
import {
	MenuOptionItemProvider,
	useMenuOptionItemContext
} from './menu-option-item-context'
import { MenuParentProvider, useMenuParentContext } from './menu-parent-context'
import { MenuStyleProvider, useMenuStyleContext } from './menu-style-context'
import {
	MenuTriggerItemProvider,
	useMenuTriggerItemContext
} from './menu-trigger-item-context'
import { useMenu } from './use-menu'

type RootProviderProps = MenuVariantProps & {
	children?: ReactNode | (({ open }: { open: boolean }) => ReactNode)
	value: UseMenuReturn
}
export function RootProvider({
	children,
	value,
	...variantProps
}: RootProviderProps) {
	const { api: parentApi, service: parentService } = useMenuParentContext()
	const { api, service } = value
	const style = menu(variantProps)

	useEffectOnce(() => {
		if (!parentService) return
		if (!parentApi) return

		parentApi.setChild(service)
		api.setParent(parentService)
	})

	const getTriggerItemProps = useCallback(
		() => parentApi?.getTriggerItemProps(api),
		[api, parentApi]
	)

	return (
		<MenuTriggerItemProvider getTriggerItemProps={getTriggerItemProps}>
			<MenuParentProvider api={api} service={service}>
				<MenuProvider value={api}>
					<MenuStyleProvider value={style}>
						{typeof children === 'function'
							? children({ open: api.open })
							: children}
					</MenuStyleProvider>
				</MenuProvider>
			</MenuParentProvider>
		</MenuTriggerItemProvider>
	)
}
RootProvider.displayName = 'Menu.RootProvider'

type RootProps = UseMenuProps &
	MenuVariantProps & {
		children?: ReactNode | (({ open }: { open: boolean }) => ReactNode)
	}
export const Root = ({ children, ...props }: RootProps) => {
	const [menuProps, variantProps] =
		createSplitProps<UseMenuProps>(propKeys)(props)

	const { api: parentApi, service: parentService } = useMenuParentContext()
	const { api, service } = useMenu(menuProps)
	const style = menu(variantProps)

	useEffectOnce(() => {
		if (!parentService) return
		if (!parentApi) return

		parentApi.setChild(service)
		api.setParent(parentService)
	})

	const getTriggerItemProps = useCallback(
		() => parentApi?.getTriggerItemProps(api),
		[api, parentApi]
	)

	return (
		<MenuTriggerItemProvider getTriggerItemProps={getTriggerItemProps}>
			<MenuParentProvider api={api} service={service}>
				<MenuProvider value={api}>
					<MenuStyleProvider value={style}>
						{typeof children === 'function'
							? children({ open: api.open })
							: children}
					</MenuStyleProvider>
				</MenuProvider>
			</MenuParentProvider>
		</MenuTriggerItemProvider>
	)
}
Root.displayName = 'Menu.Root'

type TriggerProps = Omit<
	ComponentPropsWithoutRef<'button'>,
	keyof zMenu.TriggerProps
> &
	zMenu.TriggerProps & { asChild?: boolean }
export const Trigger = forwardRef<HTMLButtonElement, TriggerProps>(
	({ asChild, value, ...props }, forwardedRef) => {
		const { getTriggerProps } = useMenuContext()
		const { className, ...mergedProps } = mergeProps(
			getTriggerProps({
				...(value ? { value } : {})
			}),
			props
		)
		const { trigger } = useMenuStyleContext()
		const mergedClassName = cx(trigger, className)

		const Component = asChild ? Slot : 'button'

		return (
			<Component
				{...mergedProps}
				className={mergedClassName}
				ref={forwardedRef}
			/>
		)
	}
)
Trigger.displayName = 'Menu.Trigger'

type PositionerProps = ComponentPropsWithoutRef<'div'>
export const Positioner = forwardRef<HTMLDivElement, PositionerProps>(
	(props, forwardedRef) => {
		const { getPositionerProps } = useMenuContext()
		const { className, ...mergedProps } = mergeProps(
			getPositionerProps(),
			props
		)
		const { positioner } = useMenuStyleContext()
		const mergedClassName = cx(positioner, className)

		return (
			<div {...mergedProps} className={mergedClassName} ref={forwardedRef} />
		)
	}
)
Positioner.displayName = 'Menu.Positioner'

type ContentProps = ComponentPropsWithoutRef<'div'>
export const Content = forwardRef<HTMLDivElement, ContentProps>(
	(props, forwardedRef) => {
		const { getContentProps } = useMenuContext()
		const { className, ...mergedProps } = mergeProps(getContentProps(), props)
		const { content } = useMenuStyleContext()
		const mergedClassName = cx(content, className)

		return (
			<div {...mergedProps} className={mergedClassName} ref={forwardedRef} />
		)
	}
)
Content.displayName = 'Menu.Content'

type ArrowProps = ComponentPropsWithoutRef<'div'>
export const Arrow = forwardRef<HTMLDivElement, ArrowProps>(
	(props, forwardedRef) => {
		const { getArrowProps } = useMenuContext()
		const { className, ...mergedProps } = mergeProps(getArrowProps(), props)
		const { arrow } = useMenuStyleContext()
		const mergedClassName = cx(arrow, className)

		return (
			<div {...mergedProps} className={mergedClassName} ref={forwardedRef} />
		)
	}
)
Arrow.displayName = 'Menu.Arrow'

type ArrowTipProps = ComponentPropsWithoutRef<'div'>
export const ArrowTip = forwardRef<HTMLDivElement, ArrowTipProps>(
	(props, forwardedRef) => {
		const { getArrowTipProps } = useMenuContext()
		const { className, ...mergedProps } = mergeProps(getArrowTipProps(), props)
		const { arrowTip } = useMenuStyleContext()
		const mergedClassName = cx(arrowTip, className)

		return (
			<div {...mergedProps} className={mergedClassName} ref={forwardedRef} />
		)
	}
)
ArrowTip.displayName = 'Menu.ArrowTip'

type ItemProps = Omit<ComponentPropsWithoutRef<'div'>, 'value'> &
	zMenu.ItemProps & {
		leadingIcon?: ReactNode
		trailingIcon?: ReactNode
		trailingText?: string
	}
export const Item = forwardRef<HTMLDivElement, ItemProps>(
	(
		{
			children,
			value,
			closeOnSelect,
			valueText,
			disabled,
			leadingIcon,
			trailingIcon,
			trailingText,
			...props
		},
		forwardedRef
	) => {
		const { getItemProps } = useMenuContext()
		const { className, ...mergedProps } = mergeProps(
			getItemProps({ value, closeOnSelect, disabled, valueText }),
			props
		)
		const { item } = useMenuStyleContext()
		const mergedClassName = cx(item, className)

		return (
			<div
				{...mergedProps}
				className={mergedClassName}
				ref={forwardedRef}
				key={value}
			>
				{leadingIcon && <div>{leadingIcon}</div>}
				<span>{children}</span>
				{trailingIcon && <div>{trailingIcon}</div>}
				{trailingText && <kbd>{trailingText}</kbd>}
			</div>
		)
	}
)
Item.displayName = 'Menu.Item'

type TriggerItemProps = ComponentPropsWithoutRef<'div'> & {
	leadingIcon?: ReactNode
	trailingIcon?: ReactNode
	trailingText?: string
}
export const TriggerItem = forwardRef<HTMLDivElement, TriggerItemProps>(
	(
		{ children, leadingIcon, trailingIcon, trailingText, ...props },
		forwardedRef
	) => {
		const { getTriggerItemProps } = useMenuTriggerItemContext()
		const { className, ...mergedProps } = mergeProps(
			getTriggerItemProps(),
			props
		)
		const { triggerItem } = useMenuStyleContext()
		const mergedClassName = cx(triggerItem, className)

		return (
			<div {...mergedProps} className={mergedClassName} ref={forwardedRef}>
				{leadingIcon && <div>{leadingIcon}</div>}
				<span>{children}</span>
				{trailingIcon && <div>{trailingIcon}</div>}
				{trailingText && <kbd>{trailingText}</kbd>}
			</div>
		)
	}
)
TriggerItem.displayName = 'Menu.TriggerItem'

type SurfaceProps = ComponentPropsWithoutRef<'div'>
export const Surface = forwardRef<HTMLDivElement, SurfaceProps>(
	(props, forwardedRef) => {
		const { getSurfaceProps } = useMenuContext()
		const { className, ...mergedProps } = mergeProps(getSurfaceProps(), props)
		const { surface } = useMenuStyleContext()
		const mergedClassName = cx(surface, className)

		return (
			<div {...mergedProps} className={mergedClassName} ref={forwardedRef} />
		)
	}
)
Surface.displayName = 'Menu.Surface'

type ItemGroupProps = ComponentPropsWithoutRef<'div'>
export const ItemGroup = forwardRef<HTMLDivElement, ItemGroupProps>(
	(props, forwardedRef) => {
		const { getItemGroupProps } = useMenuContext()
		const defaultId = useId()
		const { id = defaultId, ...rest } = props
		const [itemGroupProps, localProps] = zMenu.splitItemGroupProps({
			id,
			...rest
		})
		const { className, ...mergedProps } = mergeProps(
			getItemGroupProps(itemGroupProps),
			localProps
		)
		const { itemGroup } = useMenuStyleContext()
		const mergedClassName = cx(itemGroup, className)

		return (
			<MenuItemGroupContext.Provider value={{ id }}>
				<div {...mergedProps} className={mergedClassName} ref={forwardedRef} />
			</MenuItemGroupContext.Provider>
		)
	}
)
ItemGroup.displayName = 'Menu.ItemGroup'

type ItemGroupLabelProps = ComponentPropsWithoutRef<'div'> &
	Partial<zMenu.ItemGroupLabelProps>
export const ItemGroupLabel = forwardRef<HTMLDivElement, ItemGroupLabelProps>(
	(props, forwardedRef) => {
		const { getItemGroupLabelProps } = useMenuContext()
		const { id: groupId } = useMenuItemGroupContext()
		const { htmlFor = groupId, ...rest } = props
		const [ItemGroupLabel, localProps] = zMenu.splitItemGroupLabelProps({
			htmlFor,
			...rest
		})
		const { className, ...mergedProps } = mergeProps(
			getItemGroupLabelProps(ItemGroupLabel),
			localProps
		)
		const { itemGroupLabel } = useMenuStyleContext()
		const mergedClassName = cx(itemGroupLabel, className)

		return (
			<div {...mergedProps} className={mergedClassName} ref={forwardedRef} />
		)
	}
)
ItemGroupLabel.displayName = 'Menu.ItemGroupLabel'

type SeparatorProps = ComponentPropsWithoutRef<'div'>
export const Separator = forwardRef<HTMLDivElement, SeparatorProps>(
	(props, forwardedRef) => {
		const { getSeparatorProps } = useMenuContext()
		const { className, ...mergedProps } = mergeProps(getSeparatorProps(), props)
		const { separator } = useMenuStyleContext()
		const mergedClassName = cx(separator, className)

		return (
			<div {...mergedProps} className={mergedClassName} ref={forwardedRef} />
		)
	}
)
Separator.displayName = 'Menu.Separator'

type OptionItemProps = ComponentPropsWithoutRef<'div'> & zMenu.OptionItemProps
export const OptionItem = forwardRef<HTMLDivElement, OptionItemProps>(
	(props, forwardedRef) => {
		const { getOptionItemProps } = useMenuContext()
		const [optionItemProps, localProps] = zMenu.splitOptionItemProps(props)
		const { className, ...mergedProps } = mergeProps(
			getOptionItemProps(optionItemProps),
			localProps
		)
		const { item } = useMenuStyleContext()
		const mergedClassName = cx(item, className)

		return (
			<MenuOptionItemProvider value={optionItemProps}>
				<div {...mergedProps} className={mergedClassName} ref={forwardedRef} />
			</MenuOptionItemProvider>
		)
	}
)
OptionItem.displayName = 'Menu.OptionItem'

type ItemTextProps = ComponentPropsWithoutRef<'div'>
export const ItemText = forwardRef<HTMLDivElement, ItemTextProps>(
	(props, forwardedRef) => {
		const { getItemTextProps } = useMenuContext()
		const { checked, value, disabled, valueText } = useMenuOptionItemContext()
		const { className, ...mergedProps } = mergeProps(
			getItemTextProps({ value, checked, disabled, valueText }),
			props
		)
		const { itemText } = useMenuStyleContext()
		const mergedClassName = cx(itemText, className)

		return (
			<div {...mergedProps} className={mergedClassName} ref={forwardedRef} />
		)
	}
)
ItemText.displayName = 'Menu.ItemText'

type ItemIndicatorProps = ComponentPropsWithoutRef<'div'>
export const ItemIndicator = forwardRef<HTMLDivElement, ItemIndicatorProps>(
	(props, forwardedRef) => {
		const { getItemIndicatorProps } = useMenuContext()
		const { checked, value, disabled, valueText } = useMenuOptionItemContext()
		const { className, ...mergedProps } = mergeProps(
			getItemIndicatorProps({ value, checked, disabled, valueText }),
			props
		)
		const { itemIndicator } = useMenuStyleContext()
		const mergedClassName = cx(itemIndicator, className)

		return (
			<div {...mergedProps} className={mergedClassName} ref={forwardedRef} />
		)
	}
)
ItemIndicator.displayName = 'Menu.ItemIndicator'
