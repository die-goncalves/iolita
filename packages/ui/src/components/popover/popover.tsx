import { cx } from '@iolita/styled-system/css'
import {
	type PopoverVariantProps,
	popover
} from '@iolita/styled-system/recipes'
import type * as zPopover from '@zag-js/popover'
import { mergeProps } from '@zag-js/react'
import { createSplitProps } from '@zag-js/utils'
import {
	type ComponentPropsWithoutRef,
	forwardRef,
	type ReactNode
} from 'react'
import { Slot } from '../../utils/slot'
import { propKeys } from './popover.props'
import type { UsePopoverProps, UsePopoverReturn } from './popover.types'
import { PopoverProvider, usePopoverContext } from './popover-context'
import {
	PopoverStyleProvider,
	usePopoverStyleContext
} from './popover-style-context'
import { usePopover } from './use-popover'

type RootProviderProps = PopoverVariantProps & {
	children: ReactNode
	value: UsePopoverReturn
}
export function RootProvider({
	children,
	value,
	...variantProps
}: RootProviderProps) {
	const style = popover(variantProps)

	return (
		<PopoverProvider value={value}>
			<PopoverStyleProvider value={style}>{children}</PopoverStyleProvider>
		</PopoverProvider>
	)
}
RootProvider.displayName = 'Popover.RootProvider'

type RootProps = UsePopoverProps & PopoverVariantProps & { children: ReactNode }
export const Root = ({ children, ...props }: RootProps) => {
	const [popoverProps, variantProps] =
		createSplitProps<UsePopoverProps>(propKeys)(props)
	const api = usePopover(popoverProps)
	const style = popover(variantProps)

	return (
		<PopoverProvider value={api}>
			<PopoverStyleProvider value={style}>{children}</PopoverStyleProvider>
		</PopoverProvider>
	)
}
Root.displayName = 'Popover.Root'

type TriggerProps = Omit<
	ComponentPropsWithoutRef<'button'>,
	keyof zPopover.TriggerProps
> &
	zPopover.TriggerProps & { asChild?: boolean }
export const Trigger = forwardRef<HTMLButtonElement, TriggerProps>(
	({ asChild, value, ...props }, forwardedRef) => {
		const { getTriggerProps } = usePopoverContext()
		const { className, ...mergedProps } = mergeProps(
			getTriggerProps({
				...(value ? { value } : {})
			}),
			props
		)
		const { trigger } = usePopoverStyleContext()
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
Trigger.displayName = 'Popover.Trigger'

type PositionerProps = ComponentPropsWithoutRef<'div'>
export const Positioner = forwardRef<HTMLDivElement, PositionerProps>(
	(props, forwardedRef) => {
		const { getPositionerProps } = usePopoverContext()
		const { className, ...mergedProps } = mergeProps(
			getPositionerProps(),
			props
		)
		const { positioner } = usePopoverStyleContext()
		const mergedClassName = cx(positioner, className)

		return (
			<div {...mergedProps} className={mergedClassName} ref={forwardedRef} />
		)
	}
)
Positioner.displayName = 'Popover.Positioner'

type ContentProps = ComponentPropsWithoutRef<'div'>
export const Content = forwardRef<HTMLDivElement, ContentProps>(
	(props, forwardedRef) => {
		const { getContentProps } = usePopoverContext()
		const { className, ...mergedProps } = mergeProps(getContentProps(), props)
		const { content } = usePopoverStyleContext()
		const mergedClassName = cx(content, className)

		return (
			<div {...mergedProps} className={mergedClassName} ref={forwardedRef} />
		)
	}
)
Content.displayName = 'Popover.Content'

type ArrowProps = ComponentPropsWithoutRef<'div'>
export const Arrow = forwardRef<HTMLDivElement, ArrowProps>(
	(props, forwardedRef) => {
		const { getArrowProps } = usePopoverContext()
		const { className, ...mergedProps } = mergeProps(getArrowProps(), props)
		const { arrow } = usePopoverStyleContext()
		const mergedClassName = cx(arrow, className)

		return (
			<div {...mergedProps} className={mergedClassName} ref={forwardedRef} />
		)
	}
)
Arrow.displayName = 'Popover.Arrow'

type ArrowTipProps = ComponentPropsWithoutRef<'div'>
export const ArrowTip = forwardRef<HTMLDivElement, ArrowTipProps>(
	(props, forwardedRef) => {
		const { getArrowTipProps } = usePopoverContext()
		const { className, ...mergedProps } = mergeProps(getArrowTipProps(), props)
		const { arrowTip } = usePopoverStyleContext()
		const mergedClassName = cx(arrowTip, className)

		return (
			<div {...mergedProps} className={mergedClassName} ref={forwardedRef} />
		)
	}
)
ArrowTip.displayName = 'Popover.ArrowTip'

type CloseTriggerProps = ComponentPropsWithoutRef<'button'> & {
	asChild?: boolean
}
export const CloseTrigger = forwardRef<HTMLButtonElement, CloseTriggerProps>(
	({ asChild, ...props }, forwardedRef) => {
		const { getCloseTriggerProps } = usePopoverContext()
		const { className, ...mergedProps } = mergeProps(
			getCloseTriggerProps(),
			props
		)
		const { closeTrigger } = usePopoverStyleContext()
		const mergedClassName = cx(closeTrigger, className)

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
CloseTrigger.displayName = 'Popover.CloseTrigger'

type TitleProps = ComponentPropsWithoutRef<'div'>
export const Title = forwardRef<HTMLDivElement, TitleProps>(
	(props, forwardedRef) => {
		const { getTitleProps } = usePopoverContext()
		const { className, ...mergedProps } = mergeProps(getTitleProps(), props)
		const { title } = usePopoverStyleContext()
		const mergedClassName = cx(title, className)

		return (
			<div {...mergedProps} className={mergedClassName} ref={forwardedRef} />
		)
	}
)
Title.displayName = 'Popover.Title'

type DescriptionProps = ComponentPropsWithoutRef<'div'>
export const Description = forwardRef<HTMLDivElement, DescriptionProps>(
	(props, forwardedRef) => {
		const { getDescriptionProps } = usePopoverContext()
		const { className, ...mergedProps } = mergeProps(
			getDescriptionProps(),
			props
		)
		const { description } = usePopoverStyleContext()
		const mergedClassName = cx(description, className)

		return (
			<div {...mergedProps} className={mergedClassName} ref={forwardedRef} />
		)
	}
)
Description.displayName = 'Popover.Description'
