import { cx } from '@iolita/styled-system/css'
import {
	type TooltipVariantProps,
	tooltip
} from '@iolita/styled-system/recipes'
import { mergeProps } from '@zag-js/react'
import type * as zTooltip from '@zag-js/tooltip'
import { createSplitProps } from '@zag-js/utils'
import {
	type ComponentPropsWithoutRef,
	forwardRef,
	type ReactNode
} from 'react'
import { Slot } from '../../utils/slot'
import { propKeys } from './tooltip.props'
import type { UseTooltipProps, UseTooltipReturn } from './tooltip.types'
import { TooltipProvider, useTooltipContext } from './tooltip-context'
import {
	TooltipStyleProvider,
	useTooltipStyleContext
} from './tooltip-style-context'
import { useTooltip } from './use-tooltip'

type RootProviderProps = TooltipVariantProps & {
	children: ReactNode
	value: UseTooltipReturn
}
export function RootProvider({
	children,
	value,
	...variantProps
}: RootProviderProps) {
	const style = tooltip(variantProps)

	return (
		<TooltipProvider value={value}>
			<TooltipStyleProvider value={style}>{children}</TooltipStyleProvider>
		</TooltipProvider>
	)
}
RootProvider.displayName = 'Tooltip.RootProvider'

type RootProps = UseTooltipProps & TooltipVariantProps & { children: ReactNode }
export const Root = ({ children, ...props }: RootProps) => {
	const [selectProps, variantProps] =
		createSplitProps<UseTooltipProps>(propKeys)(props)
	const api = useTooltip(selectProps)
	const style = tooltip(variantProps)

	return (
		<TooltipProvider value={api}>
			<TooltipStyleProvider value={style}>{children}</TooltipStyleProvider>
		</TooltipProvider>
	)
}
Root.displayName = 'Tooltip.Root'

type TriggerProps = Omit<
	ComponentPropsWithoutRef<'button'>,
	keyof zTooltip.TriggerProps
> &
	zTooltip.TriggerProps & { asChild?: boolean }
export const Trigger = forwardRef<HTMLButtonElement, TriggerProps>(
	({ asChild, value, ...props }, forwardedRef) => {
		const { getTriggerProps } = useTooltipContext()
		const { className, ...mergedProps } = mergeProps(
			getTriggerProps({
				...(value !== undefined ? { value } : {})
			}),
			props
		)
		const { trigger } = useTooltipStyleContext()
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
Trigger.displayName = 'Tooltip.Trigger'

type PositionerProps = ComponentPropsWithoutRef<'div'>
export const Positioner = forwardRef<HTMLDivElement, PositionerProps>(
	(props, forwardedRef) => {
		const { getPositionerProps } = useTooltipContext()
		const { className, ...mergedProps } = mergeProps(
			getPositionerProps(),
			props
		)
		const { positioner } = useTooltipStyleContext()
		const mergedClassName = cx(positioner, className)

		return (
			<div {...mergedProps} className={mergedClassName} ref={forwardedRef} />
		)
	}
)
Positioner.displayName = 'Tooltip.Positioner'

type ContentProps = ComponentPropsWithoutRef<'div'>
export const Content = forwardRef<HTMLDivElement, ContentProps>(
	(props, forwardedRef) => {
		const { getContentProps } = useTooltipContext()
		const { className, ...mergedProps } = mergeProps(getContentProps(), props)
		const { content } = useTooltipStyleContext()
		const mergedClassName = cx(content, className)

		return (
			<div {...mergedProps} className={mergedClassName} ref={forwardedRef} />
		)
	}
)
Content.displayName = 'Tooltip.Content'

type ArrowProps = ComponentPropsWithoutRef<'div'>
export const Arrow = forwardRef<HTMLDivElement, ArrowProps>(
	(props, forwardedRef) => {
		const { getArrowProps } = useTooltipContext()
		const { className, ...mergedProps } = mergeProps(getArrowProps(), props)
		const { arrow } = useTooltipStyleContext()
		const mergedClassName = cx(arrow, className)

		return (
			<div {...mergedProps} className={mergedClassName} ref={forwardedRef} />
		)
	}
)
Arrow.displayName = 'Tooltip.Arrow'

type ArrowTipProps = ComponentPropsWithoutRef<'div'>
export const ArrowTip = forwardRef<HTMLDivElement, ArrowTipProps>(
	(props, forwardedRef) => {
		const { getArrowTipProps } = useTooltipContext()
		const { className, ...mergedProps } = mergeProps(getArrowTipProps(), props)
		const { arrowTip } = useTooltipStyleContext()
		const mergedClassName = cx(arrowTip, className)

		return (
			<div {...mergedProps} className={mergedClassName} ref={forwardedRef} />
		)
	}
)
ArrowTip.displayName = 'Tooltip.ArrowTip'

type ScrollAreaProps = ComponentPropsWithoutRef<'div'>
export const ScrollArea = forwardRef<HTMLDivElement, ScrollAreaProps>(
	(props, forwardedRef) => {
		const { getScrollAreaProps } = useTooltipContext()
		const { className, ...mergedProps } = mergeProps(
			getScrollAreaProps(),
			props
		)
		const { scrollArea } = useTooltipStyleContext()
		const mergedClassName = cx(scrollArea, className)

		return (
			<div {...mergedProps} className={mergedClassName} ref={forwardedRef} />
		)
	}
)
ScrollArea.displayName = 'Tooltip.ScrollArea'

type ScrollAreaViewportProps = ComponentPropsWithoutRef<'div'>
export const ScrollAreaViewport = forwardRef<
	HTMLDivElement,
	ScrollAreaViewportProps
>((props, forwardedRef) => {
	const { getScrollAreaViewportProps } = useTooltipContext()
	const { className, ...mergedProps } = mergeProps(
		getScrollAreaViewportProps(),
		props
	)
	const { scrollAreaViewport } = useTooltipStyleContext()
	const mergedClassName = cx(scrollAreaViewport, className)

	return <div {...mergedProps} className={mergedClassName} ref={forwardedRef} />
})
ScrollAreaViewport.displayName = 'Tooltip.ScrollAreaViewport'

type BodyProps = ComponentPropsWithoutRef<'div'>
export const Body = forwardRef<HTMLDivElement, BodyProps>(
	(props, forwardedRef) => {
		const { getBodyProps } = useTooltipContext()
		const { className, ...mergedProps } = mergeProps(getBodyProps(), props)
		const { body } = useTooltipStyleContext()
		const mergedClassName = cx(body, className)

		return (
			<div {...mergedProps} className={mergedClassName} ref={forwardedRef} />
		)
	}
)
Body.displayName = 'Tooltip.Body'
