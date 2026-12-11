import type { ItemGroupProps } from '@zag-js/select'
import { createContext, useContext } from 'react'

export type SelectItemGroupContextProps = ItemGroupProps | null
export const SelectItemGroupContext =
	createContext<SelectItemGroupContextProps>(null)
SelectItemGroupContext.displayName = 'SelectItemGroupContext'

export function useSelectItemGroupContext() {
	const ctx = useContext(SelectItemGroupContext)
	if (!ctx) {
		throw new Error(
			'useSelectItemGroupContext must be used within <Select.ItemGroup />'
		)
	}
	return ctx
}
