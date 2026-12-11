import type { select } from '@iolita/styled-system/recipes'
import { createContext, type ReactNode, useContext } from 'react'

export type SelectStyle = ReturnType<typeof select>

export type SelectStyleContextProps = SelectStyle | null
export const SelectStyleContext = createContext<SelectStyleContextProps>(null)
SelectStyleContext.displayName = 'SelectStyleContext'

type SelectProviderProps = { value: SelectStyle; children: ReactNode }
export function SelectStyleProvider({ value, children }: SelectProviderProps) {
	return (
		<SelectStyleContext.Provider value={value}>
			{children}
		</SelectStyleContext.Provider>
	)
}

export function useSelectStyleContext() {
	const ctx = useContext(SelectStyleContext)
	if (!ctx) {
		throw new Error('useSelectStyleContext must be used within <Select.Root />')
	}
	return ctx
}
