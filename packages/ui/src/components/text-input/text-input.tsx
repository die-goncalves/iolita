import { cx } from '@iolita/styled-system/css'
import {
	type TextInputVariantProps,
	textInput
} from '@iolita/styled-system/recipes'
import { mergeProps } from '@zag-js/react'
import { createSplitProps } from '@zag-js/utils'
import {
	type ComponentPropsWithoutRef,
	forwardRef,
	useLayoutEffect
} from 'react'
import { propKeys } from './text-input.props'
import type { UseTextInputProps, UseTextInputReturn } from './text-input.types'
import { TextInputProvider, useTextInputContext } from './text-input-context'
import {
	TextInputStyleProvider,
	useTextInputStyleContext
} from './text-input-style-context'
import { useTextInput } from './use-text-input'

type RootInnerProps = ComponentPropsWithoutRef<'div'>
const RootInner = forwardRef<HTMLDivElement, RootInnerProps>(
	(props, forwardedRef) => {
		const { getRootProps } = useTextInputContext()
		const { className, ...mergedProps } = mergeProps(getRootProps(), props)
		const { root } = useTextInputStyleContext()
		const mergedClassName = cx(root, className)

		return (
			<div {...mergedProps} className={mergedClassName} ref={forwardedRef} />
		)
	}
)

type RootProviderProps = ComponentPropsWithoutRef<'div'> &
	TextInputVariantProps & {
		value: UseTextInputReturn
	}
export const RootProvider = forwardRef<HTMLDivElement, RootProviderProps>(
	({ value, ...props }, forwardedRef) => {
		const [variantProps, rootInnerProps] = textInput.splitVariantProps(props)
		const style = textInput(variantProps)

		return (
			<TextInputProvider value={value}>
				<TextInputStyleProvider value={style}>
					<RootInner {...rootInnerProps} ref={forwardedRef} />
				</TextInputStyleProvider>
			</TextInputProvider>
		)
	}
)
RootProvider.displayName = 'TextInput.RootProvider'

type RootProps = Omit<
	ComponentPropsWithoutRef<'div'>,
	keyof UseTextInputProps
> &
	UseTextInputProps &
	TextInputVariantProps
export const Root = forwardRef<HTMLDivElement, RootProps>(
	(props, forwardedRef) => {
		const [textInputProps, restProps] =
			createSplitProps<UseTextInputProps>(propKeys)(props)

		const [variantProps, rootInnerProps] =
			textInput.splitVariantProps(restProps)
		const api = useTextInput(textInputProps)
		const style = textInput(variantProps)

		return (
			<TextInputProvider value={api}>
				<TextInputStyleProvider value={style}>
					<RootInner {...rootInnerProps} ref={forwardedRef} />
				</TextInputStyleProvider>
			</TextInputProvider>
		)
	}
)
Root.displayName = 'TextInput.Root'

type LabelProps = Omit<ComponentPropsWithoutRef<'label'>, 'id'>
export const Label = forwardRef<HTMLLabelElement, LabelProps>(
	(props, forwardedRef) => {
		const { getLabelProps } = useTextInputContext()
		const { className, ...mergedProps } = mergeProps(getLabelProps(), props)
		const { label } = useTextInputStyleContext()
		const mergedClassName = cx(label, className)

		return (
			// biome-ignore lint/a11y/noLabelWithoutControl: label component, input is provided by the consumer
			<label {...mergedProps} className={mergedClassName} ref={forwardedRef} />
		)
	}
)
Label.displayName = 'TextInput.Label'

type InputProps = Omit<ComponentPropsWithoutRef<'input'>, 'id'>
export const Input = forwardRef<HTMLInputElement, InputProps>(
	(props, forwardedRef) => {
		const { getInputProps } = useTextInputContext()
		const { className, ...mergedProps } = mergeProps(getInputProps(), props)
		const { input } = useTextInputStyleContext()
		const mergedClassName = cx(input, className)

		return (
			<input {...mergedProps} className={mergedClassName} ref={forwardedRef} />
		)
	}
)
Input.displayName = 'TextInput.Input'

type SupportingTextProps = ComponentPropsWithoutRef<'div'>
export const SupportingText = forwardRef<HTMLDivElement, SupportingTextProps>(
	(props, forwardedRef) => {
		const { getSupportingTextProps, register } = useTextInputContext()
		const { className, ...mergedProps } = mergeProps(
			getSupportingTextProps(),
			props
		)
		const { supportingText } = useTextInputStyleContext()
		const mergedClassName = cx(supportingText, className)

		useLayoutEffect(() => register.supportingText(), [register])

		return (
			<div {...mergedProps} className={mergedClassName} ref={forwardedRef} />
		)
	}
)
SupportingText.displayName = 'TextInput.SupportingText'

type ErrorTextProps = ComponentPropsWithoutRef<'p'>
export const ErrorText = forwardRef<HTMLParagraphElement, ErrorTextProps>(
	(props, forwardedRef) => {
		const { getErrorTextProps, invalid, register } = useTextInputContext()
		const { className, ...mergedProps } = mergeProps(getErrorTextProps(), props)
		const { errorText } = useTextInputStyleContext()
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
ErrorText.displayName = 'TextInput.ErrorText'
