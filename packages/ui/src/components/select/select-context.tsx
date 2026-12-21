import { createContext, type ReactNode, useContext } from 'react'
import type { UseSelectReturn } from './select.types'

export type SelectContextProps = UseSelectReturn | null
export const SelectContext = createContext<SelectContextProps>(null)
SelectContext.displayName = 'SelectContext'

type SelectProviderProps = { value: UseSelectReturn; children: ReactNode }
export function SelectProvider({ value, children }: SelectProviderProps) {
	return (
		<SelectContext.Provider value={value}>{children}</SelectContext.Provider>
	)
}

export function useSelectContext() {
	const ctx = useContext(SelectContext)
	if (!ctx) {
		throw new Error('useSelectContext must be used within <Select.Root />')
	}
	return ctx
}
