import { createContext, type ReactNode, useContext } from 'react'
import type { UseCheckboxReturn } from './checkbox.types'

export type CheckboxContextProps = UseCheckboxReturn | null
export const CheckboxContext = createContext<CheckboxContextProps>(null)
CheckboxContext.displayName = 'CheckboxContext'

type CheckboxProviderProps = {
	children: ReactNode
	value: UseCheckboxReturn
}
export function CheckboxProvider({ children, value }: CheckboxProviderProps) {
	return (
		<CheckboxContext.Provider value={value}>
			{children}
		</CheckboxContext.Provider>
	)
}

export function useCheckboxContext() {
	const ctx = useContext(CheckboxContext)
	if (!ctx) {
		throw new Error('useCheckboxContext must be used within <Checkbox.Root />')
	}
	return ctx
}
