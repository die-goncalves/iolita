import type { ItemState } from '@zag-js/select'
import { createContext, useContext } from 'react'

export type SelectItemStateContextValue = ItemState | null
export const SelectItemStateContext =
	createContext<SelectItemStateContextValue>(null)
SelectItemStateContext.displayName = 'SelectItemStateContext'

export function useSelectItemStateContext() {
	const ctx = useContext(SelectItemStateContext)
	if (!ctx) {
		throw new Error(
			'useSelectItemStateContext must be used within <Select.Item />'
		)
	}
	return ctx
}
