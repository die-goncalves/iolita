import { css } from '@iolita/styled-system/css'
import type { Meta, StoryObj } from '@storybook/react-vite'
import type { ListCollection } from '@zag-js/collection'
import { Portal } from '@zag-js/react'
import { type ComponentProps, useRef, useState } from 'react'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
import { Button } from '../button'
import { Presence } from '../presence'
import { collection, Select } from '.'
import { useSelect } from './use-select'

type SelectStoryProps = Omit<
	ComponentProps<typeof Select.Root>,
	'collection'
> & {
	collection: ListCollection<{
		label: string
		value: string
		group?: string
	}>
}

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories#default-export
/**
 * An accessible select component for choosing one or more options from a list,
 * with form integration and supporting or error descriptions.
 */
const meta = {
	title: 'Components/Form/Select',
	component: Select.Root,
	parameters: {
		// Optional parameter to center the component in the Canvas. More info: https://storybook.js.org/docs/configure/story-layout
		layout: 'fullscreen'
	},
	// This component will have an automatically generated Autodocs entry: https://storybook.js.org/docs/writing-docs/autodocs
	tags: ['autodocs'],
	// More on argTypes: https://storybook.js.org/docs/api/arg-types
	argTypes: {
		collection: {
			control: 'object',
			description: 'The item collection.',
			table: {
				type: { summary: 'ListCollection<T>' }
			}
		},
		disabled: {
			control: 'boolean',
			description: 'Whether the select is disabled.',
			table: {
				defaultValue: { summary: 'false' },
				type: { summary: 'boolean | undefined' }
			}
		},
		invalid: {
			control: 'boolean',
			description: 'Whether the select is invalid.',
			table: {
				defaultValue: { summary: 'false' },
				type: { summary: 'boolean | undefined' }
			}
		},
		required: {
			control: 'boolean',
			description: 'Whether the select is required.',
			table: {
				defaultValue: { summary: 'false' },
				type: { summary: 'boolean | undefined' }
			}
		},
		id: {
			control: 'text',
			description: 'The unique identifier of the machine.',
			table: {
				type: { summary: 'string' }
			}
		},
		ids: {
			control: 'text',
			description:
				'The ids of the elements in the select. Useful for composition.',
			table: {
				type: { summary: 'ElementIds' },
				disable: true
			}
		},
		open: {
			control: 'boolean',
			description: 'The controlled open state of the select.',
			table: {
				defaultValue: { summary: 'false' },
				type: { summary: 'boolean' }
			}
		},
		defaultOpen: {
			control: 'boolean',
			description:
				"The initial open state of the select when rendered. Use when you don't need to control the open state of the select.",
			table: {
				defaultValue: { summary: 'false' },
				type: { summary: 'boolean | undefined' }
			}
		},
		multiple: {
			control: 'boolean',
			description: 'Whether to allow multiple selection.',
			table: {
				defaultValue: { summary: 'false' },
				type: { summary: 'boolean | undefined' }
			}
		},
		closeOnSelect: {
			control: 'boolean',
			description: 'Whether the select should close after an item is selected.',
			table: {
				defaultValue: { summary: 'true' },
				type: { summary: 'boolean | undefined' }
			}
		},
		loopFocus: {
			control: 'boolean',
			description:
				'Whether to loop the keyboard navigation through the options.',
			table: {
				defaultValue: { summary: 'false' },
				type: { summary: 'boolean | undefined' }
			}
		},
		deselectable: {
			control: 'boolean',
			description:
				'Whether the value can be cleared by clicking the selected item. Only applicable for single selection.',
			table: {
				type: { summary: 'boolean | undefined' }
			}
		},
		name: {
			control: 'text',
			description:
				'The name of the select element, used when submitting an HTML form.',
			table: {
				type: { summary: 'string | undefined' }
			}
		}
	},
	// Use `fn` to spy on the onClick arg, which will appear in the actions panel once invoked: https://storybook.js.org/docs/essentials/actions#story-args
	args: {}
} satisfies Meta<SelectStoryProps>

export default meta
type Story = StoryObj<SelectStoryProps>

const Template: Pick<Story, 'decorators'> = {
	decorators: [
		(Story, context) => (
			<div
				className={css({
					width: '100%',
					height: context.viewMode === 'docs' ? '384px' : '100dvh',
					padding: '2'
				})}
			>
				<div
					className={css({
						position: 'relative',
						display: 'flex',
						justifyContent: 'center',
						alignItems: 'center',
						width: '100%',
						height: '100%'
					})}
				>
					<Story />
				</div>
			</div>
		)
	]
}

type FormValues = {
	option: string
}

const options = ['option-1', 'option-2', 'option-3', 'option-4'] as const

type Options = (typeof options)[number]

const fieldOptions: {
	value: Options
	label: string
	disabled?: boolean
	'data-testid'?: string
}[] = [
	{
		value: 'option-1',
		label: 'Option 1',
		'data-testid': 'option-1'
	},
	{
		value: 'option-2',
		label: 'Option 2',
		'data-testid': 'option-2'
	},
	{ value: 'option-3', label: 'Option 3' },
	{ value: 'option-4', label: 'Option 4', disabled: true }
]

const fieldGroupOptions: {
	value: Options
	label: string
	disabled?: boolean
	'data-testid'?: string
	group?: string
}[] = [
	{
		value: 'option-1',
		label: 'Option 1',
		'data-testid': 'option-1',
		group: 'Group 1'
	},
	{
		value: 'option-2',
		label: 'Option 2',
		'data-testid': 'option-2',
		group: 'Group 1'
	},
	{ value: 'option-3', label: 'Option 3', group: 'Group 2' },
	{ value: 'option-4', label: 'Option 4', disabled: true, group: 'Group 2' }
]

const collectionOptions = collection<{
	label: string
	value: string
	group?: string
}>({
	items: fieldOptions,
	itemToString: item => item.label,
	itemToValue: item => item.value,
	groupBy: item => item.group || 'default'
})

const collectionGroupOptions = collection<{
	label: string
	value: string
	group?: string
}>({
	items: fieldGroupOptions,
	itemToString: item => item.label,
	itemToValue: item => item.value,
	groupBy: item => item.group || 'default'
})

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
/**
 * The standard behavior of the select component. Demonstrates opening and
 * closing the listbox via click and keyboard (`Enter`, `ArrowDown`, `Escape`),
 * selecting an option, disabled item handling, and focus management.
 */
export const Overview: Story = {
	...Template,
	args: { collection: collectionOptions },
	parameters: {
		controls: {
			exclude: ['children']
		}
	},
	render: args => {
		return (
			<div
				className={css({
					width: '100%',
					maxWidth: '72'
				})}
			>
				<Select.Root {...args}>
					<Select.Label data-testid="label">Label</Select.Label>

					<Select.Control>
						<Select.Trigger>
							<Select.ValueText placeholder="Select option" />
						</Select.Trigger>
						<Select.ClearTrigger />
						<Select.Indicator />
					</Select.Control>

					<Portal>
						<Select.Positioner>
							<Select.Content>
								{collectionOptions.items.map(item => (
									<Select.Item key={item.value} item={item}>
										<Select.ItemIndicator />
										<Select.ItemText>{item.label}</Select.ItemText>
									</Select.Item>
								))}
							</Select.Content>
						</Select.Positioner>
					</Portal>

					<Select.HiddenSelect data-testid="input" />
				</Select.Root>
			</div>
		)
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement)
		const trigger = await canvas.findByRole('combobox')
		const select = await canvas.findByTestId('input')

		await expect(trigger).toHaveAttribute('aria-expanded', 'false')
		await expect(trigger).toHaveTextContent('Select option')
		await expect(document.querySelector('[role="listbox"]')).not.toBeVisible()

		await userEvent.click(trigger)

		await expect(await screen.findByRole('listbox')).toBeVisible()
		await expect(trigger).toHaveAttribute('aria-expanded', 'true')
		await expect(
			within(screen.getByRole('listbox')).getAllByRole('option')
		).toHaveLength(fieldOptions.length)
		await expect(
			within(screen.getByRole('listbox')).getByRole('option', {
				name: /option 4/i
			})
		).toHaveAttribute('data-disabled')

		await userEvent.click(screen.getByRole('option', { name: /option 2/i }))

		await expect(
			await screen.findByRole('listbox', { hidden: true })
		).toHaveAttribute('data-state', 'closed')

		await waitFor(
			async () => await expect(trigger).toHaveTextContent('Option 2')
		)
		await waitFor(async () => await expect(select).toHaveValue('option-2'))

		await waitFor(async () => {
			await expect(trigger).toHaveFocus()
		})
		await userEvent.keyboard('{Enter}')
		await expect(await screen.findByRole('listbox')).toBeVisible()
		await waitFor(async () => {
			await expect(screen.getByRole('listbox')).toHaveFocus()
		})
		await expect(
			screen.getByRole('option', { name: /option 2/i })
		).toHaveAttribute('data-highlighted')

		await userEvent.keyboard('{ArrowDown}')
		await waitFor(
			async () =>
				await expect(
					screen.getByRole('option', { name: /option 3/i })
				).toHaveAttribute('data-highlighted')
		)

		await userEvent.keyboard('{Escape}')

		await expect(document.querySelector('[role="listbox"]')).not.toBeVisible()
		await waitFor(async () => {
			await expect(trigger).toHaveFocus()
		})
		await expect(trigger).toHaveAttribute('aria-expanded', 'false')

		trigger.blur()
	}
}

/**
 * Demonstrates grouping options into labeled sections (`Select.ItemGroup` and
 * `Select.ItemGroupLabel`) linked via `aria-labelledby` within the listbox.
 */
export const WithGroup: Story = {
	...Template,
	args: { collection: collectionGroupOptions },
	parameters: {
		controls: {
			disable: true
		}
	},
	render: args => {
		return (
			<div
				className={css({
					width: '100%',
					maxWidth: '72'
				})}
			>
				<Select.Root {...args}>
					<Select.Label data-testid="label">Label</Select.Label>

					<Select.Control>
						<Select.Trigger>
							<Select.ValueText placeholder="Select option" />
						</Select.Trigger>
						<Select.ClearTrigger />
						<Select.Indicator />
					</Select.Control>

					<Portal>
						<Select.Positioner>
							<Select.Content>
								{collectionGroupOptions.group().map(([type, group]) => (
									<Select.ItemGroup key={type}>
										<Select.ItemGroupLabel>{type}</Select.ItemGroupLabel>
										{group.map(item => (
											<Select.Item key={item.value} item={item}>
												<Select.ItemIndicator />
												<Select.ItemText>{item.label}</Select.ItemText>
											</Select.Item>
										))}
									</Select.ItemGroup>
								))}
							</Select.Content>
						</Select.Positioner>
					</Portal>

					<Select.HiddenSelect data-testid="input" />
				</Select.Root>
			</div>
		)
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement)
		const trigger = await canvas.findByRole('combobox')

		await expect(trigger).toHaveAttribute('aria-expanded', 'false')
		await expect(trigger).toHaveTextContent('Select option')
		await expect(
			await screen.findByRole('listbox', { hidden: true })
		).not.toBeVisible()

		await userEvent.click(trigger)

		await expect(await screen.findByRole('listbox')).toBeVisible()
		await expect(trigger).toHaveAttribute('aria-expanded', 'true')

		const groups = within(screen.getByRole('listbox')).getAllByRole('group')
		await expect(groups).toHaveLength(2)

		const group1 = within(screen.getByRole('listbox')).getByRole('group', {
			name: /group 1/i
		})
		await expect(group1).toBeVisible()
		const label1 = within(group1).getByText('Group 1')
		await expect(label1).toBeVisible()

		const group2 = within(screen.getByRole('listbox')).getByRole('group', {
			name: /Group 2/i
		})
		await expect(group2).toBeVisible()
		const label2 = within(group2).getByText('Group 2')
		await expect(label2).toBeVisible()

		await expect(group1).toHaveAttribute('aria-labelledby', label1.id)
		await expect(group2).toHaveAttribute('aria-labelledby', label2.id)

		await expect(within(group1).getAllByRole('option')).toHaveLength(2)
		await expect(within(group2).getAllByRole('option')).toHaveLength(2)
		await expect(
			within(group1).queryByRole('option', { name: /option 3/i })
		).not.toBeInTheDocument()

		await userEvent.keyboard('{Escape}')

		await expect(
			await screen.findByRole('listbox', { hidden: true })
		).not.toBeVisible()

		await waitFor(async () => {
			await expect(trigger).toHaveFocus()
		})
		await expect(trigger).toHaveAttribute('aria-expanded', 'false')

		trigger.blur()
	}
}

/**
 * Demonstrates the disabled state of the select component. Prevents opening the
 * listbox, removes the trigger from the tab sequence, and exposes
 * `data-disabled`.
 */
export const Disabled: Story = {
	...Template,
	args: { collection: collectionOptions, disabled: true },
	parameters: {
		controls: {
			disable: true
		}
	},
	render: args => {
		return (
			<div
				className={css({
					width: '100%',
					maxWidth: '72'
				})}
			>
				<div
					className={css({
						width: '100%',
						maxWidth: '72'
					})}
				>
					<Select.Root {...args}>
						<Select.Label data-testid="label">Label</Select.Label>

						<Select.Control>
							<Select.Trigger>
								<Select.ValueText placeholder="Select option" />
							</Select.Trigger>
							<Select.ClearTrigger />
							<Select.Indicator />
						</Select.Control>

						<Portal>
							<Select.Positioner>
								<Select.Content>
									{collectionOptions.items.map(item => (
										<Select.Item key={item.value} item={item}>
											<Select.ItemIndicator />
											<Select.ItemText>{item.label}</Select.ItemText>
										</Select.Item>
									))}
								</Select.Content>
							</Select.Positioner>
						</Portal>

						<Select.HiddenSelect data-testid="input" />
					</Select.Root>
				</div>
			</div>
		)
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement)
		const trigger = await canvas.findByRole('combobox')
		const select = await canvas.findByTestId('input')

		await expect(trigger).toHaveAttribute('aria-expanded', 'false')
		await expect(trigger).toHaveTextContent('Select option')
		await expect(
			await screen.findByRole('listbox', { hidden: true })
		).not.toBeVisible()

		await expect(trigger).toBeDisabled()
		await expect(trigger).toHaveAttribute('data-disabled')

		await userEvent.click(trigger)

		await expect(
			await screen.findByRole('listbox', { hidden: true })
		).not.toBeVisible()
		await expect(trigger).toHaveAttribute('aria-expanded', 'false')

		await userEvent.tab()

		await waitFor(async () => {
			await expect(trigger).not.toHaveFocus()
		})

		await expect(trigger).toHaveTextContent('Select option')
		await expect(select).not.toHaveValue()
	}
}

/**
 * Demonstrates multi-selection mode (`multiple`) with
 * `aria-multiselectable="true"`, toggling multiple options while keeping the
 * listbox open and syncing values with the underlying select element.
 */
export const Multiselect: Story = {
	...Template,
	args: { collection: collectionOptions, multiple: true },
	parameters: {
		controls: {
			disable: true
		}
	},
	render: args => {
		return (
			<div
				className={css({
					width: '100%',
					maxWidth: '72'
				})}
			>
				<Select.Root {...args}>
					<Select.Label data-testid="label">Label</Select.Label>

					<Select.Control>
						<Select.Trigger>
							<Select.ValueText placeholder="Select option" />
						</Select.Trigger>
						<Select.ClearTrigger />
						<Select.Indicator />
					</Select.Control>

					<Portal>
						<Select.Positioner>
							<Select.Content>
								{collectionOptions.items.map(item => (
									<Select.Item key={item.value} item={item}>
										<Select.ItemIndicator />
										<Select.ItemText>{item.label}</Select.ItemText>
									</Select.Item>
								))}
							</Select.Content>
						</Select.Positioner>
					</Portal>

					<Select.HiddenSelect data-testid="input" />
				</Select.Root>
			</div>
		)
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement)
		const trigger = await canvas.findByRole('combobox')
		const select = await canvas.findByTestId('input')

		await expect(trigger).toHaveAttribute('aria-expanded', 'false')
		await expect(trigger).toHaveTextContent('Select option')
		await expect(document.querySelector('[role="listbox"]')).not.toBeVisible()

		await userEvent.click(trigger)

		await expect(await screen.findByRole('listbox')).toBeVisible()
		await expect(trigger).toHaveAttribute('aria-expanded', 'true')
		await expect(screen.getByRole('listbox')).toHaveAttribute(
			'aria-multiselectable',
			'true'
		)

		const option1 = within(screen.getByRole('listbox')).getByRole('option', {
			name: /option 1/i
		})
		const option2 = within(screen.getByRole('listbox')).getByRole('option', {
			name: /option 2/i
		})

		await userEvent.click(option1)
		await waitFor(
			async () => await expect(option1).toHaveAttribute('data-state', 'checked')
		)
		await userEvent.click(option2)
		await waitFor(
			async () => await expect(option2).toHaveAttribute('data-state', 'checked')
		)
		await waitFor(
			async () => await expect(select).toHaveValue(['option-1', 'option-2'])
		)

		await expect(screen.getByRole('listbox')).toBeVisible()
		await expect(screen.getByRole('listbox')).toHaveAttribute(
			'data-state',
			'open'
		)

		await userEvent.click(option1)
		await waitFor(
			async () =>
				await expect(option1).toHaveAttribute('data-state', 'unchecked')
		)
		await waitFor(async () => await expect(select).toHaveValue(['option-2']))

		await userEvent.keyboard('{Escape}')

		await expect(document.querySelector('[role="listbox"]')).not.toBeVisible()
		await waitFor(async () => {
			await expect(trigger).toHaveFocus()
		})
		await expect(trigger).toHaveAttribute('aria-expanded', 'false')

		trigger.blur()
	}
}

/**
 * Demonstrates displaying both supporting text and error text in an invalid
 * state, exposing `aria-invalid="true"` and aggregating both description IDs
 * into `aria-describedby`.
 */
export const WithSupportingTextAndError: Story = {
	...Template,
	args: { collection: collectionOptions, invalid: true },
	parameters: {
		controls: {
			disable: true
		}
	},
	render: args => {
		return (
			<div
				className={css({
					width: '100%',
					maxWidth: '72'
				})}
			>
				<Select.Root {...args}>
					<Select.Label data-testid="label">Label</Select.Label>

					<Select.Control>
						<Select.Trigger>
							<Select.ValueText placeholder="Select option" />
						</Select.Trigger>
						<Select.ClearTrigger />
						<Select.Indicator />
					</Select.Control>

					<Select.SupportingText data-testid="supporting-text">
						Some supporting text.
					</Select.SupportingText>

					<Select.ErrorText data-testid="error-text">
						Some error text.
					</Select.ErrorText>

					<Portal>
						<Select.Positioner>
							<Select.Content>
								{collectionOptions.items.map(item => (
									<Select.Item key={item.value} item={item}>
										<Select.ItemIndicator />
										<Select.ItemText>{item.label}</Select.ItemText>
									</Select.Item>
								))}
							</Select.Content>
						</Select.Positioner>
					</Portal>

					<Select.HiddenSelect data-testid="input" />
				</Select.Root>
			</div>
		)
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement)
		const select = await canvas.findByTestId('input')
		const label = await canvas.findByTestId('label')
		const supportingText = await canvas.findByTestId('supporting-text')
		const errorText = await canvas.findByTestId('error-text')

		await expect(label).toHaveAttribute('data-invalid')
		await expect(select).toHaveAttribute('aria-invalid', 'true')
		await expect(select).toHaveAttribute('data-invalid')

		await expect(supportingText).toBeVisible()
		await expect(supportingText).toHaveTextContent('Some supporting text.')
		await expect(errorText).toBeVisible()
		await expect(errorText).toHaveTextContent('Some error text.')

		await expect(supportingText.id).toBeTruthy()
		await expect(errorText.id).toBeTruthy()
		await expect(select).toHaveAttribute(
			'aria-describedby',
			`${supportingText.id} ${errorText.id}`
		)
	}
}

/**
 * Demonstrates native HTML form integration and constraint validation for a
 * required single select, capturing invalid events and displaying error text.
 */
export const WithForm: Story = {
	...Template,
	args: {
		collection: collectionOptions,
		name: 'option',
		required: true
	},
	parameters: {
		controls: {
			include: ['collection', 'name', 'required']
		}
	},
	render: args => {
		const [formData, setFormData] = useState<FormValues>()
		const submitted = useRef(false)
		const [errors, setErrors] = useState<Record<string, { message: string }>>(
			{}
		)
		const hiddenRef = useRef<HTMLSelectElement>(null)

		const clearErrors = () => {
			setErrors({})
		}

		function handleInvalidCapture(
			evt: React.SyntheticEvent<HTMLFormElement, Event>
		) {
			evt.preventDefault()

			const field = evt.target as HTMLSelectElement

			setErrors(prev => ({
				...prev,
				[field.name]: { message: field.validationMessage }
			}))
		}

		function handleSubmit(evt: React.SubmitEvent<HTMLFormElement>) {
			evt.preventDefault()
			const form = evt.currentTarget

			submitted.current = true
			clearErrors()

			if (!form.checkValidity()) {
				const first = Array.from(form.elements).find(
					(el): el is HTMLSelectElement =>
						el instanceof HTMLSelectElement &&
						el.willValidate &&
						!el.validity.valid
				)

				first?.focus()
				return
			}

			const values = Object.fromEntries(
				new FormData(form)
			) as unknown as FormValues
			setFormData(values)
		}

		function handleChange(evt: React.ChangeEvent<HTMLFormElement, Element>) {
			if (!submitted.current) return

			const field: EventTarget = evt.target
			if (!(field instanceof HTMLSelectElement) || !field.name) return

			if (field.checkValidity()) {
				setErrors(prev => {
					const { [field.name]: _removed, ...rest } = prev
					return rest
				})
			}
		}

		return (
			<div
				className={css({
					width: '100%',
					maxWidth: '72'
				})}
			>
				<form
					data-testid="form"
					className={css({
						display: 'flex',
						flexDirection: 'column',
						gap: '4',
						width: '100%'
					})}
					noValidate
					onInvalidCapture={handleInvalidCapture}
					onSubmit={handleSubmit}
					onChange={handleChange}
				>
					<Select.Root {...args} invalid={!!errors.option}>
						<Select.Label data-testid="label">Label</Select.Label>

						<Select.Control>
							<Select.Trigger data-testid="trigger">
								<Select.ValueText placeholder="Select option" />
							</Select.Trigger>
							<Select.ClearTrigger />
							<Select.Indicator />
						</Select.Control>

						<Select.ErrorText data-testid="error-text">
							{errors.option?.message}
						</Select.ErrorText>

						<Portal>
							<Select.Positioner>
								<Select.Content>
									{collectionOptions.items.map(item => (
										<Select.Item key={item.value} item={item}>
											<Select.ItemIndicator />
											<Select.ItemText>{item.label}</Select.ItemText>
										</Select.Item>
									))}
								</Select.Content>
							</Select.Positioner>
						</Portal>

						<Select.HiddenSelect data-testid="input" ref={hiddenRef} />
					</Select.Root>

					<Button type="submit" variant="solid">
						Send
					</Button>
				</form>

				{formData && (
					<pre
						className={css({
							marginBlockStart: '4',
							padding: '2',
							background: 'token(colors.violet.50)',
							borderWidth: 'thin',
							borderStyle: 'dashed',
							borderColor: 'token(colors.violet.800)',
							fontSize: 'sm'
						})}
					>
						<code>{JSON.stringify(formData, null, 2)}</code>
					</pre>
				)}
			</div>
		)
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement)
		const select = await canvas.findByTestId('input')
		const submit = canvas.getByRole('button', { name: 'Send' })

		await expect(select).not.toHaveAttribute('aria-invalid')
		await expect(select).not.toHaveAttribute('data-invalid')
		await expect(canvas.queryByTestId('error-text')).not.toBeInTheDocument()

		await userEvent.click(submit)
		const errorText = await canvas.findByTestId('error-text')
		await expect(errorText).toBeVisible()
		await expect(select).toHaveAttribute('aria-invalid', 'true')
		await expect(select).toHaveAttribute('data-invalid')
		await expect(select).toHaveAttribute('aria-describedby', `${errorText.id}`)

		const trigger = await canvas.findByTestId('trigger')
		trigger.focus()

		await userEvent.keyboard('{Enter}')
		await expect(await screen.findByRole('listbox')).toBeVisible()
		await waitFor(async () => {
			await expect(screen.getByRole('listbox')).toHaveFocus()
		})
		await expect(screen.getByRole('listbox')).toHaveAttribute(
			'data-state',
			'open'
		)
		await expect(
			screen.getByRole('option', { name: /option 1/i })
		).toHaveAttribute('data-highlighted')

		await userEvent.keyboard('{ArrowDown}')
		await expect(
			screen.getByRole('option', { name: /option 2/i })
		).toHaveAttribute('data-highlighted')

		await userEvent.keyboard('{Enter}')
		await expect(
			await screen.findByRole('listbox', { hidden: true })
		).toHaveAttribute('data-state', 'closed')
		await waitFor(() => {
			expect(
				document.querySelector('[data-part="item"][data-value="option-2"]')
			).toHaveAttribute('data-state', 'checked')
		})

		await expect(select).toHaveValue('option-2')

		await expect(canvas.queryByTestId('error-text')).not.toBeInTheDocument()
		await expect(select).not.toHaveAttribute('aria-invalid')
		await expect(select).not.toHaveAttribute('data-invalid')
		await expect(select).not.toHaveAttribute('aria-describedby')

		await userEvent.click(submit)
	}
}

/**
 * Demonstrates native HTML form integration and constraint validation for a
 * required multi-select field, capturing invalid events, displaying error text
 * and collecting multiple selected values on submission.
 */
export const WithFormMultiselect: Story = {
	...Template,
	args: {
		collection: collectionOptions,
		name: 'option',
		required: true,
		multiple: true
	},
	parameters: {
		controls: {
			include: ['collection', 'name', 'required', 'multiple']
		}
	},
	render: args => {
		const [formData, setFormData] = useState<FormValues>()
		const submitted = useRef(false)
		const [errors, setErrors] = useState<Record<string, { message: string }>>(
			{}
		)
		const hiddenRef = useRef<HTMLSelectElement>(null)

		const clearErrors = () => {
			setErrors({})
		}

		function handleInvalidCapture(
			evt: React.SyntheticEvent<HTMLFormElement, Event>
		) {
			evt.preventDefault()

			const field = evt.target as HTMLSelectElement

			setErrors(prev => ({
				...prev,
				[field.name]: { message: field.validationMessage }
			}))
		}

		function handleSubmit(evt: React.SubmitEvent<HTMLFormElement>) {
			evt.preventDefault()
			const form = evt.currentTarget

			submitted.current = true
			clearErrors()

			if (!form.checkValidity()) {
				const first = Array.from(form.elements).find(
					(el): el is HTMLSelectElement =>
						el instanceof HTMLSelectElement &&
						el.willValidate &&
						!el.validity.valid
				)

				first?.focus()
				return
			}

			const values = new FormData(form).getAll(
				'option'
			) as unknown as FormValues

			setFormData(values)
		}

		function handleChange(evt: React.ChangeEvent<HTMLFormElement, Element>) {
			if (!submitted.current) return

			const field: EventTarget = evt.target
			if (!(field instanceof HTMLSelectElement) || !field.name) return

			if (field.checkValidity()) {
				setErrors(prev => {
					const { [field.name]: _removed, ...rest } = prev
					return rest
				})
			}
		}

		return (
			<div
				className={css({
					width: '100%',
					maxWidth: '72'
				})}
			>
				<form
					data-testid="form"
					className={css({
						display: 'flex',
						flexDirection: 'column',
						gap: '4',
						width: '100%'
					})}
					noValidate
					onInvalidCapture={handleInvalidCapture}
					onSubmit={handleSubmit}
					onChange={handleChange}
				>
					<Select.Root {...args} invalid={!!errors.option}>
						<Select.Label data-testid="label">Label</Select.Label>

						<Select.Control>
							<Select.Trigger data-testid="trigger">
								<Select.ValueText placeholder="Select option" />
							</Select.Trigger>
							<Select.ClearTrigger />
							<Select.Indicator />
						</Select.Control>

						<Select.ErrorText data-testid="error-text">
							{errors.option?.message}
						</Select.ErrorText>

						<Portal>
							<Select.Positioner>
								<Select.Content>
									{collectionOptions.items.map(item => (
										<Select.Item key={item.value} item={item}>
											<Select.ItemIndicator />
											<Select.ItemText>{item.label}</Select.ItemText>
										</Select.Item>
									))}
								</Select.Content>
							</Select.Positioner>
						</Portal>

						<Select.HiddenSelect data-testid="input" ref={hiddenRef} />
					</Select.Root>

					<Button type="submit" variant="solid">
						Send
					</Button>
				</form>

				{formData && (
					<pre
						className={css({
							marginBlockStart: '4',
							padding: '2',
							background: 'token(colors.violet.50)',
							borderWidth: 'thin',
							borderStyle: 'dashed',
							borderColor: 'token(colors.violet.800)',
							fontSize: 'sm'
						})}
					>
						<code>{JSON.stringify(formData, null, 2)}</code>
					</pre>
				)}
			</div>
		)
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement)
		const select = await canvas.findByTestId('input')
		const submit = canvas.getByRole('button', { name: 'Send' })

		await expect(select).not.toHaveAttribute('aria-invalid')
		await expect(select).not.toHaveAttribute('data-invalid')
		await expect(canvas.queryByTestId('error-text')).not.toBeInTheDocument()

		await userEvent.click(submit)
		const errorText = await canvas.findByTestId('error-text')
		await expect(errorText).toBeVisible()
		await expect(select).toHaveAttribute('aria-invalid', 'true')
		await expect(select).toHaveAttribute('data-invalid')
		await expect(select).toHaveAttribute('aria-describedby', `${errorText.id}`)

		const trigger = await canvas.findByTestId('trigger')
		trigger.focus()

		await userEvent.keyboard('{Enter}')
		await expect(await screen.findByRole('listbox')).toBeVisible()
		await waitFor(async () => {
			await expect(screen.getByRole('listbox')).toHaveFocus()
		})
		await expect(screen.getByRole('listbox')).toHaveAttribute(
			'data-state',
			'open'
		)
		await waitFor(async () => {
			await expect(
				screen.getByRole('option', { name: /option 1/i })
			).toHaveAttribute('data-highlighted')
		})

		await userEvent.keyboard('{ArrowDown}')
		await waitFor(async () => {
			await expect(
				screen.getByRole('option', { name: /option 2/i })
			).toHaveAttribute('data-highlighted')
		})

		await userEvent.keyboard('{Enter}')
		await waitFor(() => {
			expect(
				document.querySelector('[data-part="item"][data-value="option-2"]')
			).toHaveAttribute('data-state', 'checked')
		})

		await userEvent.keyboard('{ArrowDown}')
		await waitFor(async () => {
			await expect(
				screen.getByRole('option', { name: /option 3/i })
			).toHaveAttribute('data-highlighted')
		})

		await userEvent.keyboard('{Enter}')
		await waitFor(() => {
			expect(
				document.querySelector('[data-part="item"][data-value="option-3"]')
			).toHaveAttribute('data-state', 'checked')
		})

		await userEvent.keyboard('{Escape}')
		await expect(
			document.querySelector('[role="listbox"][data-part="content"]')
		).toHaveAttribute('data-state', 'closed')

		await expect(select).toHaveValue(['option-2', 'option-3'])

		await expect(canvas.queryByTestId('error-text')).not.toBeInTheDocument()
		await expect(select).not.toHaveAttribute('aria-invalid')
		await expect(select).not.toHaveAttribute('data-invalid')
		await expect(select).not.toHaveAttribute('aria-describedby')

		await userEvent.click(submit)
	}
}

/**
 * Demonstrates the inversion of control pattern via `useSelect` and
 * `Select.RootProvider` for hoisting or managing select state externally.
 */
export const RootProvider: Story = {
	...Template,
	args: { collection: collectionOptions, name: 'option' },
	parameters: {
		controls: {
			exclude: ['children']
		}
	},
	render: ({ disabled, ids, invalid, name, required, collection }) => {
		const select = useSelect({
			collection,
			disabled,
			ids,
			invalid,
			name,
			required
		})

		return (
			<div
				className={css({
					width: '100%',
					maxWidth: '72'
				})}
			>
				<Select.RootProvider value={select}>
					<Select.Label data-testid="label">Label</Select.Label>

					<Select.Control>
						<Select.Trigger>
							<Select.ValueText placeholder="Select option" />
						</Select.Trigger>
						<Select.ClearTrigger />
						<Select.Indicator />
					</Select.Control>

					<Portal>
						<Select.Positioner>
							<Select.Content>
								{collectionOptions.items.map(item => (
									<Select.Item key={item.value} item={item}>
										<Select.ItemIndicator />
										<Select.ItemText>{item.label}</Select.ItemText>
									</Select.Item>
								))}
							</Select.Content>
						</Select.Positioner>
					</Portal>

					<Select.HiddenSelect data-testid="input" />
				</Select.RootProvider>
			</div>
		)
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement)
		const trigger = await canvas.findByRole('combobox')
		const select = await canvas.findByTestId('input')

		await expect(trigger).toHaveAttribute('aria-expanded', 'false')
		await expect(trigger).toHaveTextContent('Select option')
		await expect(document.querySelector('[role="listbox"]')).not.toBeVisible()

		await userEvent.click(trigger)

		await expect(await screen.findByRole('listbox')).toBeVisible()
		await expect(trigger).toHaveAttribute('aria-expanded', 'true')
		await expect(
			within(screen.getByRole('listbox')).getAllByRole('option')
		).toHaveLength(fieldOptions.length)
		await expect(
			within(screen.getByRole('listbox')).getByRole('option', {
				name: /option 4/i
			})
		).toHaveAttribute('data-disabled')

		await userEvent.click(screen.getByRole('option', { name: /option 2/i }))

		await expect(
			await screen.findByRole('listbox', { hidden: true })
		).toHaveAttribute('data-state', 'closed')

		await waitFor(
			async () => await expect(trigger).toHaveTextContent('Option 2')
		)
		await waitFor(async () => await expect(select).toHaveValue('option-2'))

		await waitFor(async () => {
			await expect(trigger).toHaveFocus()
		})
		await userEvent.keyboard('{Enter}')
		await expect(await screen.findByRole('listbox')).toBeVisible()
		await waitFor(async () => {
			await expect(screen.getByRole('listbox')).toHaveFocus()
		})
		await expect(
			screen.getByRole('option', { name: /option 2/i })
		).toHaveAttribute('data-highlighted')

		await userEvent.keyboard('{ArrowDown}')
		await waitFor(
			async () =>
				await expect(
					screen.getByRole('option', { name: /option 3/i })
				).toHaveAttribute('data-highlighted')
		)

		await userEvent.keyboard('{Escape}')

		await expect(document.querySelector('[role="listbox"]')).not.toBeVisible()
		await waitFor(async () => {
			await expect(trigger).toHaveFocus()
		})
		await expect(trigger).toHaveAttribute('aria-expanded', 'false')

		trigger.blur()
	}
}

/**
 * Demonstrates animated open and close transitions for the select content using
 * presence and portal composition.
 */
export const WithAnimation: Story = {
	...Template,
	args: { collection: collectionOptions },
	parameters: {
		controls: {
			disable: true
		}
	},
	render: args => {
		return (
			<div
				className={css({
					width: '100%',
					maxWidth: '72'
				})}
			>
				<Select.Root {...args}>
					{({ open }) => (
						<>
							<Select.Label data-testid="label">Label</Select.Label>

							<Select.Control>
								<Select.Trigger>
									<Select.ValueText placeholder="Select option" />
								</Select.Trigger>
								<Select.ClearTrigger />
								<Select.Indicator />
							</Select.Control>

							<Presence.Root present={open}>
								{({ shouldUnmount }) => {
									return (
										!shouldUnmount && (
											<Portal>
												<Select.Positioner>
													<Presence.Gate
														asChild
														className={css({
															'&[data-placement^=top]': {
																'--slide-offset-y': 'var(--spacing-2)'
															},
															'&[data-placement^=bottom]': {
																'--slide-offset-y':
																	'calc(var(--spacing-2) * -1)'
															},
															'&[data-placement^=left]': {
																'--slide-offset-x': 'var(--spacing-2)'
															},
															'&[data-placement^=right]': {
																'--slide-offset-x':
																	'calc(var(--spacing-2) * -1)'
															},
															_open: {
																willChange:
																	'inset-block-start, inset-inline-start, opacity',
																animationDuration: '500ms, 200ms',
																animationName: 'slide-in, fade-in',
																animationTimingFunction:
																	'var(--easings-m3-exp-spatial), var(--easings-m3-exp-effects)'
															},
															_closed: {
																animationDuration: '350ms, 150ms',
																animationName: 'slide-out, fade-out',
																animationTimingFunction:
																	'var(--easings-m3-exp-fast-spatial), var(--easings-m3-exp-fast-effects)'
															}
														})}
													>
														<Select.Content>
															{collectionOptions.items.map(item => (
																<Select.Item key={item.value} item={item}>
																	<Select.ItemIndicator />
																	<Select.ItemText>
																		{item.label}
																	</Select.ItemText>
																</Select.Item>
															))}
														</Select.Content>
													</Presence.Gate>
												</Select.Positioner>
											</Portal>
										)
									)
								}}
							</Presence.Root>

							<Select.HiddenSelect data-testid="input" />
						</>
					)}
				</Select.Root>
			</div>
		)
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement)
		const trigger = await canvas.findByRole('combobox')

		const onanimationstart = fn()
		const onanimationend = fn()
		document.body.addEventListener('animationstart', onanimationstart)
		document.body.addEventListener('animationend', onanimationend)

		try {
			await expect(document.querySelector('[role="listbox"]')).not.toBeVisible()

			await userEvent.tab()
			await waitFor(async () => {
				await expect(trigger).toHaveFocus()
			})

			await userEvent.keyboard('{Enter}')

			await waitFor(async () => {
				await expect(onanimationstart).toHaveBeenCalled()
			})
			await waitFor(async () => {
				await expect(onanimationend).toHaveBeenCalled()
			})

			onanimationstart.mockClear()
			onanimationend.mockClear()

			const listbox = await screen.findByRole('listbox')
			await expect(listbox).toBeVisible()
			await expect(listbox).toHaveAttribute('data-state', 'open')
			await expect(within(listbox).getAllByRole('option')).toHaveLength(
				fieldOptions.length
			)

			await userEvent.keyboard('{Escape}')
			await expect(listbox).toHaveAttribute('data-state', 'closed')

			await waitFor(async () => {
				await expect(onanimationstart).toHaveBeenCalled()
			})
			await waitFor(async () => {
				await expect(onanimationend).toHaveBeenCalled()
			})

			onanimationstart.mockClear()
			onanimationend.mockClear()

			await waitFor(async () => {
				await expect(
					document.querySelector('[role="listbox"]')
				).not.toBeVisible()
			})

			await waitFor(async () => {
				await expect(trigger).toHaveFocus()
			})
			await waitFor(async () => {
				await expect(trigger).toHaveAttribute('aria-expanded', 'false')
			})

			trigger.blur()
		} finally {
			document.removeEventListener('animationstart', onanimationstart)
			document.removeEventListener('animationend', onanimationend)
		}
	}
}
