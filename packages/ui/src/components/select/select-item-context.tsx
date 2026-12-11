import type { ItemProps } from '@zag-js/select'
import { createContext, useContext } from 'react'

export type SelectItemContextValue = ItemProps | null
export const SelectItemContext = createContext<SelectItemContextValue>(null)
SelectItemContext.displayName = 'SelectItemContext'

export function useSelectItemContext() {
	const ctx = useContext(SelectItemContext)
	if (!ctx) {
		throw new Error('useSelectItemContext must be used within <Select.Item />')
	}
	return ctx
}
