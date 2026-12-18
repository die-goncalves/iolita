import { createRef, type ReactNode, StrictMode } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, render, renderHook } from 'vitest-browser-react'
import { collection, Select } from '.'
import type { UseSelectProps, UseSelectReturn } from './select.types'
import { useSelectContext } from './select-context'
import { useSelectItemContext } from './select-item-context'
import { useSelectItemGroupContext } from './select-item-group-context'
import { useSelectItemStateContext } from './select-item-state-context'
import { useSelectStyleContext } from './select-style-context'
import { useSelect } from './use-select'

type Option = { label: string; value: string; disabled?: boolean }

const options = collection<Option>({
	items: [
		{ label: 'Option 1', value: 'option-1' },
		{ label: 'Option 2', value: 'option-2' },
		{ label: 'Option 3', value: 'option-3', disabled: true }
	],
	itemToString: item => item.label,
	itemToValue: item => item.value
})

const single = collection<Option>({
	items: [{ label: 'Option 1', value: 'option-1' }],
	itemToString: item => item.label,
	itemToValue: item => item.value
})

type BasicProps = Omit<
	React.ComponentProps<typeof Select.Root>,
	'collection' | 'children'
> & { extra?: ReactNode }

function Basic({ extra, ...props }: BasicProps) {
	return (
		<Select.Root collection={options} {...props}>
			<Select.Label>Label</Select.Label>
			<Select.Control>
				<Select.Trigger>
					<Select.ValueText placeholder="Select option" />
				</Select.Trigger>
			</Select.Control>
			{extra}
			<Select.Positioner>
				<Select.Content>
					{options.items.map(item => (
						<Select.Item key={item.value} item={item}>
							<Select.ItemIndicator />
							<Select.ItemText>{item.label}</Select.ItemText>
						</Select.Item>
					))}
				</Select.Content>
			</Select.Positioner>
			<Select.HiddenSelect data-testid="hidden-select" />
		</Select.Root>
	)
}

const parts = [
	'root',
	'label',
	'control',
	'trigger',
	'valueText',
	'clearTrigger',
	'indicator',
	'positioner',
	'content',
	'list',
	'itemGroup',
	'itemGroupLabel',
	'item',
	'itemText',
	'itemIndicator',
	'supportingText',
	'errorText'
] as const

type Part = (typeof parts)[number]

const toKebab = (value: string) =>
	value.replace(/[A-Z]/g, match => `-${match.toLowerCase()}`)

function Full({
	partProps
}: {
	partProps: (part: Part) => { 'data-testid': string; className: string }
}) {
	return (
		<Select.Root collection={single} open invalid {...partProps('root')}>
			<Select.Label {...partProps('label')}>Label</Select.Label>
			<Select.Control {...partProps('control')}>
				<Select.Trigger {...partProps('trigger')}>
					<Select.ValueText {...partProps('valueText')} placeholder="Select" />
				</Select.Trigger>
				<Select.ClearTrigger {...partProps('clearTrigger')} />
				<Select.Indicator {...partProps('indicator')} />
			</Select.Control>
			<Select.SupportingText {...partProps('supportingText')}>
				Some supporting text.
			</Select.SupportingText>
			<Select.ErrorText {...partProps('errorText')}>
				Some error text.
			</Select.ErrorText>
			<Select.Positioner {...partProps('positioner')}>
				<Select.Content {...partProps('content')}>
					<Select.List {...partProps('list')}>
						<Select.ItemGroup {...partProps('itemGroup')}>
							<Select.ItemGroupLabel {...partProps('itemGroupLabel')}>
								Group
							</Select.ItemGroupLabel>
							<Select.Item
								item={single.items[0] as Option}
								{...partProps('item')}
							>
								<Select.ItemIndicator {...partProps('itemIndicator')} />
								<Select.ItemText {...partProps('itemText')}>
									Option 1
								</Select.ItemText>
							</Select.Item>
						</Select.ItemGroup>
					</Select.List>
				</Select.Content>
			</Select.Positioner>
		</Select.Root>
	)
}

describe('select', () => {
	afterEach(async () => {
		await cleanup()
		vi.useRealTimers()
		vi.restoreAllMocks()
	})

	describe('rendering', () => {
		it('applies data-scope and data-part attributes to every part', async () => {
			const screen = await render(
				<Full partProps={part => ({ 'data-testid': part, className: '' })} />
			)

			for (const part of parts) {
				const locator = screen.getByTestId(part)

				await expect.element(locator).toHaveAttribute('data-scope', 'select')
				await expect
					.element(locator)
					.toHaveAttribute('data-part', toKebab(part))
			}
		})

		it('merges custom classNames with styled-system recipe classes across all subcomponents', async () => {
			const screen = await render(
				<Full
					partProps={part => ({
						'data-testid': part,
						className: `custom-${part}`
					})}
				/>
			)

			for (const part of parts) {
				const locator = screen.getByTestId(part)

				await expect.element(locator).toHaveClass(`select__${part}`)
				await expect.element(locator).toHaveClass(`custom-${part}`)
			}
		})

		it('forwards refs to underlying DOM nodes across all subcomponents', async () => {
			const rootRef = createRef<HTMLDivElement>()
			const labelRef = createRef<HTMLLabelElement>()
			const controlRef = createRef<HTMLDivElement>()
			const triggerRef = createRef<HTMLButtonElement>()
			const valueTextRef = createRef<HTMLSpanElement>()
			const clearTriggerRef = createRef<HTMLButtonElement>()
			const indicatorRef = createRef<HTMLDivElement>()
			const supportingTextRef = createRef<HTMLDivElement>()
			const errorTextRef = createRef<HTMLParagraphElement>()
			const positionerRef = createRef<HTMLDivElement>()
			const contentRef = createRef<HTMLDivElement>()
			const listRef = createRef<HTMLDivElement>()
			const itemGroupRef = createRef<HTMLDivElement>()
			const itemGroupLabelRef = createRef<HTMLDivElement>()
			const itemRef = createRef<HTMLLIElement>()
			const itemTextRef = createRef<HTMLSpanElement>()
			const itemIndicatorRef = createRef<HTMLDivElement>()
			const hiddenSelectRef = createRef<HTMLSelectElement>()

			await render(
				<Select.Root collection={single} open invalid ref={rootRef}>
					<Select.Label ref={labelRef}>Label</Select.Label>
					<Select.Control ref={controlRef}>
						<Select.Trigger ref={triggerRef}>
							<Select.ValueText ref={valueTextRef} />
						</Select.Trigger>
						<Select.ClearTrigger ref={clearTriggerRef} />
						<Select.Indicator ref={indicatorRef} />
					</Select.Control>
					<Select.SupportingText ref={supportingTextRef}>
						Some supporting text.
					</Select.SupportingText>
					<Select.ErrorText ref={errorTextRef}>
						Some error text.
					</Select.ErrorText>
					<Select.Positioner ref={positionerRef}>
						<Select.Content ref={contentRef}>
							<Select.List ref={listRef}>
								<Select.ItemGroup ref={itemGroupRef}>
									<Select.ItemGroupLabel ref={itemGroupLabelRef}>
										Group
									</Select.ItemGroupLabel>
									<Select.Item item={single.items[0] as Option} ref={itemRef}>
										<Select.ItemIndicator ref={itemIndicatorRef} />
										<Select.ItemText ref={itemTextRef}>
											Option 1
										</Select.ItemText>
									</Select.Item>
								</Select.ItemGroup>
							</Select.List>
						</Select.Content>
					</Select.Positioner>
					<Select.HiddenSelect ref={hiddenSelectRef} />
				</Select.Root>
			)

			expect(rootRef.current).toBeInstanceOf(HTMLDivElement)
			expect(labelRef.current).toBeInstanceOf(HTMLLabelElement)
			expect(controlRef.current).toBeInstanceOf(HTMLDivElement)
			expect(triggerRef.current).toBeInstanceOf(HTMLButtonElement)
			expect(valueTextRef.current).toBeInstanceOf(HTMLSpanElement)
			expect(clearTriggerRef.current).toBeInstanceOf(HTMLButtonElement)
			expect(indicatorRef.current).toBeInstanceOf(HTMLDivElement)
			expect(supportingTextRef.current).toBeInstanceOf(HTMLDivElement)
			expect(errorTextRef.current).toBeInstanceOf(HTMLParagraphElement)
			expect(positionerRef.current).toBeInstanceOf(HTMLDivElement)
			expect(contentRef.current).toBeInstanceOf(HTMLDivElement)
			expect(listRef.current).toBeInstanceOf(HTMLDivElement)
			expect(itemGroupRef.current).toBeInstanceOf(HTMLDivElement)
			expect(itemGroupLabelRef.current).toBeInstanceOf(HTMLDivElement)
			expect(itemRef.current).toBeInstanceOf(HTMLLIElement)
			expect(itemTextRef.current).toBeInstanceOf(HTMLSpanElement)
			expect(itemIndicatorRef.current).toBeInstanceOf(HTMLDivElement)
			expect(hiddenSelectRef.current).toBeInstanceOf(HTMLSelectElement)
		})
	})

	describe('error text', () => {
		it('does not render when the select is valid', async () => {
			const screen = await render(
				<Basic
					extra={
						<Select.ErrorText data-testid="error-text">
							Some error text.
						</Select.ErrorText>
					}
				/>
			)

			await expect.element(screen.getByRole('combobox')).toBeInTheDocument()
			await expect
				.element(screen.getByTestId('error-text'))
				.not.toBeInTheDocument()
		})

		it('renders with role alert when the select is invalid', async () => {
			const screen = await render(
				<Basic
					invalid
					extra={
						<Select.ErrorText data-testid="error-text">
							Some error text.
						</Select.ErrorText>
					}
				/>
			)

			await expect
				.element(screen.getByTestId('error-text'))
				.toHaveAttribute('role', 'alert')
		})

		it('toggles the error id in aria-describedby as the select toggles between valid and invalid', async () => {
			const select = (invalid: boolean) => (
				<Basic
					invalid={invalid}
					extra={
						<Select.ErrorText data-testid="error-text">
							Some error text.
						</Select.ErrorText>
					}
				/>
			)

			const screen = await render(select(false))
			const hiddenSelect = screen.getByTestId('hidden-select')

			await expect.element(hiddenSelect).not.toHaveAttribute('aria-describedby')

			await screen.rerender(select(true))

			await expect
				.element(hiddenSelect)
				.toHaveAttribute(
					'aria-describedby',
					screen.getByTestId('error-text').element().id
				)

			await screen.rerender(select(false))

			await expect.element(hiddenSelect).not.toHaveAttribute('aria-describedby')
		})
	})

	describe('supporting text', () => {
		it('keeps aria-describedby registered under StrictMode double-invocation of effects', async () => {
			const screen = await render(
				<StrictMode>
					<Basic
						extra={
							<Select.SupportingText data-testid="supporting-text">
								Some supporting text.
							</Select.SupportingText>
						}
					/>
				</StrictMode>
			)

			await expect
				.element(screen.getByTestId('hidden-select'))
				.toHaveAttribute(
					'aria-describedby',
					screen.getByTestId('supporting-text').element().id
				)
		})
	})

	describe('ids', () => {
		it('derives the ids of the custom parts from the provided id', async () => {
			const screen = await render(
				<Basic
					id="my-field"
					invalid
					extra={
						<>
							<Select.SupportingText data-testid="supporting-text">
								Some supporting text.
							</Select.SupportingText>
							<Select.ErrorText data-testid="error-text">
								Some error text.
							</Select.ErrorText>
						</>
					}
				/>
			)

			await expect
				.element(screen.getByTestId('supporting-text'))
				.toHaveAttribute('id', 'select:my-field:supporting-text')
			await expect
				.element(screen.getByTestId('error-text'))
				.toHaveAttribute('id', 'select:my-field:error-text')
			await expect
				.element(screen.getByRole('listbox', { includeHidden: true }))
				.toHaveAttribute('id', 'select:my-field:content')
		})

		it('prioritizes custom ids over the id-derived values', async () => {
			const screen = await render(
				<Basic
					id="my-field"
					invalid
					ids={{
						supportingText: 'my-supporting-text',
						errorText: 'my-error-text'
					}}
					extra={
						<>
							<Select.SupportingText data-testid="supporting-text">
								Some supporting text.
							</Select.SupportingText>
							<Select.ErrorText data-testid="error-text">
								Some error text.
							</Select.ErrorText>
						</>
					}
				/>
			)

			await expect
				.element(screen.getByTestId('supporting-text'))
				.toHaveAttribute('id', 'my-supporting-text')
			await expect
				.element(screen.getByTestId('error-text'))
				.toHaveAttribute('id', 'my-error-text')
			await expect
				.element(screen.getByTestId('hidden-select'))
				.toHaveAttribute('aria-describedby', 'my-supporting-text my-error-text')
		})
	})

	describe('context guards', () => {
		it.each([
			['useSelectContext', useSelectContext, '<Select.Root />'],
			['useSelectStyleContext', useSelectStyleContext, '<Select.Root />'],
			['useSelectItemContext', useSelectItemContext, '<Select.Item />'],
			[
				'useSelectItemStateContext',
				useSelectItemStateContext,
				'<Select.Item />'
			],
			[
				'useSelectItemGroupContext',
				useSelectItemGroupContext,
				'<Select.ItemGroup />'
			]
		])('throws error when %s is used outside its provider', async (name, hook, owner) => {
			await expect(async () => {
				await renderHook(() => hook())
			}).rejects.toThrow(`${name} must be used within ${owner}`)
		})

		it('provides the item props and item state inside Select.Item', async () => {
			let itemContext: ReturnType<typeof useSelectItemContext> | undefined
			let itemState: ReturnType<typeof useSelectItemStateContext> | undefined

			const Consumer = () => {
				itemContext = useSelectItemContext()
				itemState = useSelectItemStateContext()
				return null
			}

			await render(
				<Select.Root collection={options} open>
					<Select.Positioner>
						<Select.Content>
							<Select.Item item={options.items[2] as Option}>
								<Consumer />
							</Select.Item>
						</Select.Content>
					</Select.Positioner>
				</Select.Root>
			)

			await vi.waitFor(() => {
				expect(itemContext).toBeDefined()
			})

			expect(itemContext).toHaveProperty('item', options.items[2])
			expect(itemState).toMatchObject({
				value: 'option-3',
				disabled: true,
				selected: false
			})
		})
	})

	describe('use-select', () => {
		it('generates an id when none is provided', async () => {
			const { result } = await renderHook(() =>
				useSelect({ collection: options })
			)

			await vi.waitFor(() => {
				expect(result.current.getTriggerProps().id).toBeTruthy()
				expect(result.current.getErrorTextProps().id).toBeTruthy()
				expect(result.current.getSupportingTextProps().id).toBeTruthy()
			})
		})

		it('applies custom id across the custom parts when explicitly configured', async () => {
			const { result } = await renderHook(() =>
				useSelect({ collection: options, id: 'custom-id' })
			)

			expect(result.current.getErrorTextProps().id).toBe(
				'select:custom-id:error-text'
			)
			expect(result.current.getSupportingTextProps().id).toBe(
				'select:custom-id:supporting-text'
			)
		})

		it('keeps a stable register reference between renders', async () => {
			const { result, rerender } = await renderHook(() =>
				useSelect({ collection: options })
			)
			const first = result.current.register

			await rerender()

			expect(result.current.register).toBe(first)
		})
	})

	describe('root provider', () => {
		const setup = async (initialProps: Partial<UseSelectProps>) => {
			const { rerender, result } = await renderHook<
				Partial<UseSelectProps>,
				UseSelectReturn
			>(init => useSelect({ collection: options, ...init }), { initialProps })

			const rootRef = createRef<HTMLDivElement>()

			const gate = () => (
				<Select.RootProvider
					value={result.current}
					ref={rootRef}
					data-testid="root"
					className="custom-root"
				>
					<Select.Control>
						<Select.Trigger>
							<Select.ValueText placeholder="Select option" />
						</Select.Trigger>
					</Select.Control>
				</Select.RootProvider>
			)

			const screen = await render(gate())

			const sync = async (props?: Partial<UseSelectProps>) => {
				if (props) await rerender(props)
				await screen.rerender(gate())
			}

			return { rootRef, screen, sync }
		}

		it('forwards the ref and className to the root element', async () => {
			const { rootRef, screen } = await setup({})

			await expect.element(screen.getByTestId('root')).toBeInTheDocument()

			expect(rootRef.current).toBeInstanceOf(HTMLDivElement)
			await expect
				.element(screen.getByTestId('root'))
				.toHaveClass('select__root')
			await expect
				.element(screen.getByTestId('root'))
				.toHaveClass('custom-root')
		})

		it('reflects external state updates when the provider is rendered again', async () => {
			const { screen, sync } = await setup({ value: [] })
			const trigger = screen.getByRole('combobox')

			await expect.element(trigger).toHaveTextContent('Select option')

			await sync({ value: ['option-2'] })

			await expect.element(trigger).toHaveTextContent('Option 2')
		})
	})
})
