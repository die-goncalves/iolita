import { cx } from '@iolita/styled-system/css'
import { type DialogVariantProps, dialog } from '@iolita/styled-system/recipes'
import type * as zDialog from '@zag-js/dialog'
import { mergeProps } from '@zag-js/react'
import { createSplitProps } from '@zag-js/utils'
import {
	type ComponentPropsWithoutRef,
	type ForwardedRef,
	forwardRef,
	type ReactNode
} from 'react'
import { Slot } from '../../utils/slot'
import { propKeys } from './dialog.props'
import type { UseDialogProps, UseDialogReturn } from './dialog.types'
import { DialogProvider, useDialogContext } from './dialog-context'
import {
	DialogStyleProvider,
	useDialogStyleContext
} from './dialog-style-context'
import {
	DialogVariantProvider,
	useDialogVariantContext
} from './dialog-variant-context'
import { useDialog } from './use-dialog'

type RootProviderProps = DialogVariantProps & {
	children: ReactNode
	value: UseDialogReturn
}
export function RootProvider({
	children,
	value,
	...variantProps
}: RootProviderProps) {
	const style = dialog(variantProps)

	return (
		<DialogProvider value={value}>
			<DialogStyleProvider value={style}>
				<DialogVariantProvider value={variantProps}>
					{children}
				</DialogVariantProvider>
			</DialogStyleProvider>
		</DialogProvider>
	)
}
RootProvider.displayName = 'Dialog.RootProvider'

type RootProps = UseDialogProps & DialogVariantProps & { children: ReactNode }
export const Root = ({ children, ...props }: RootProps) => {
	const [dialogProps, variantProps] =
		createSplitProps<UseDialogProps>(propKeys)(props)
	const api = useDialog(dialogProps)
	const style = dialog(variantProps)

	return (
		<DialogProvider value={api}>
			<DialogStyleProvider value={style}>
				<DialogVariantProvider value={variantProps}>
					{children}
				</DialogVariantProvider>
			</DialogStyleProvider>
		</DialogProvider>
	)
}
Root.displayName = 'Dialog.Root'

type TriggerProps = Omit<
	ComponentPropsWithoutRef<'button'>,
	keyof zDialog.TriggerProps
> &
	zDialog.TriggerProps & { asChild?: boolean }
export const Trigger = forwardRef<HTMLButtonElement, TriggerProps>(
	({ asChild, value, ...props }, forwardedRef) => {
		const { getTriggerProps } = useDialogContext()
		const { className, ...mergedProps } = mergeProps(
			getTriggerProps({
				...(value ? { value } : {})
			}),
			props
		)
		const { trigger } = useDialogStyleContext()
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
Trigger.displayName = 'Dialog.Trigger'

type BackdropProps = ComponentPropsWithoutRef<'div'>
export const Backdrop = forwardRef<HTMLDivElement, BackdropProps>(
	(props, forwardedRef) => {
		const { getBackdropProps } = useDialogContext()
		const { className, ...mergedProps } = mergeProps(getBackdropProps(), props)
		const { backdrop } = useDialogStyleContext()
		const mergedClassName = cx(backdrop, className)

		return (
			<div {...mergedProps} className={mergedClassName} ref={forwardedRef} />
		)
	}
)
Backdrop.displayName = 'Dialog.Backdrop'

type PositionerProps = ComponentPropsWithoutRef<'div'>
export const Positioner = forwardRef<HTMLDivElement, PositionerProps>(
	(props, forwardedRef) => {
		const { getPositionerProps } = useDialogContext()
		const { className, ...mergedProps } = mergeProps(
			getPositionerProps(),
			props
		)
		const { positioner } = useDialogStyleContext()
		const mergedClassName = cx(positioner, className)

		return (
			<div {...mergedProps} className={mergedClassName} ref={forwardedRef} />
		)
	}
)
Positioner.displayName = 'Dialog.Positioner'

type ContentProps = ComponentPropsWithoutRef<'div'>
export const Content = forwardRef<HTMLDivElement, ContentProps>(
	(props, forwardedRef) => {
		const { getContentProps } = useDialogContext()
		const { className, ...mergedProps } = mergeProps(getContentProps(), props)
		const { placement } = useDialogVariantContext()
		const { content } = useDialogStyleContext()
		const mergedClassName = cx(content, className)

		return (
			<div
				{...mergedProps}
				data-placement={placement}
				className={mergedClassName}
				ref={forwardedRef}
			/>
		)
	}
)
Content.displayName = 'Dialog.Content'

type CloseTriggerProps = ComponentPropsWithoutRef<'button'> & {
	asChild?: boolean
}
export const CloseTrigger = forwardRef<HTMLButtonElement, CloseTriggerProps>(
	({ asChild, ...props }, forwardedRef) => {
		const { getCloseTriggerProps } = useDialogContext()
		const { className, ...mergedProps } = mergeProps(
			getCloseTriggerProps(),
			props
		)
		const { closeTrigger } = useDialogStyleContext()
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
CloseTrigger.displayName = 'Dialog.CloseTrigger'

type HeadlineProps = ComponentPropsWithoutRef<'div'>
export const Headline = forwardRef<HTMLDivElement, HeadlineProps>(
	(props, forwardedRef) => {
		const { getHeadlineProps } = useDialogContext()
		const { className, ...mergedProps } = mergeProps(getHeadlineProps(), props)
		const { headline } = useDialogStyleContext()
		const mergedClassName = cx(headline, className)

		return (
			<div {...mergedProps} className={mergedClassName} ref={forwardedRef} />
		)
	}
)
Headline.displayName = 'Dialog.Headline'

type HeadingTag = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
type TitleProps<T extends HeadingTag = 'h3'> = ComponentPropsWithoutRef<T> & {
	as?: T
}
export const Title = forwardRef(
	<T extends HeadingTag = 'h3'>(
		{ as, ...props }: TitleProps<T>,
		forwardedRef: ForwardedRef<HTMLHeadingElement>
	) => {
		const { getTitleProps } = useDialogContext()
		const { className, ...mergedProps } = mergeProps(getTitleProps(), props)
		const { title } = useDialogStyleContext()
		const mergedClassName = cx(title, className)

		const Component = as || 'h3'

		return (
			<Component
				{...mergedProps}
				className={mergedClassName}
				ref={forwardedRef}
			/>
		)
	}
)
Title.displayName = 'Dialog.Title'

type DescriptionProps = ComponentPropsWithoutRef<'div'>
export const Description = forwardRef<HTMLDivElement, DescriptionProps>(
	(props, forwardedRef) => {
		const { getDescriptionProps } = useDialogContext()
		const { className, ...mergedProps } = mergeProps(
			getDescriptionProps(),
			props
		)
		const { description } = useDialogStyleContext()
		const mergedClassName = cx(description, className)

		return (
			<div {...mergedProps} className={mergedClassName} ref={forwardedRef} />
		)
	}
)
Description.displayName = 'Dialog.Description'

type ActionProps = ComponentPropsWithoutRef<'div'>
export const Action = forwardRef<HTMLDivElement, ActionProps>(
	(props, forwardedRef) => {
		const { getActionProps } = useDialogContext()
		const { className, ...mergedProps } = mergeProps(getActionProps(), props)
		const { action } = useDialogStyleContext()
		const mergedClassName = cx(action, className)

		return (
			<div {...mergedProps} className={mergedClassName} ref={forwardedRef} />
		)
	}
)
Action.displayName = 'Dialog.Action'
