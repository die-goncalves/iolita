import { createContext, type ReactNode, useContext } from 'react'
import type { UseCheckboxGroupReturn } from './use-checkbox-group'

export type CheckboxGroupContextProps = UseCheckboxGroupReturn | null
export const CheckboxGroupContext =
	createContext<CheckboxGroupContextProps>(null)
CheckboxGroupContext.displayName = 'CheckboxGroupContext'

type CheckboxGroupProviderProps = {
	children: ReactNode
	value: UseCheckboxGroupReturn
}
export function CheckboxGroupProvider({
	children,
	value
}: CheckboxGroupProviderProps) {
	return (
		<CheckboxGroupContext.Provider value={value}>
			{children}
		</CheckboxGroupContext.Provider>
	)
}

export function useCheckboxGroupContext() {
	return useContext(CheckboxGroupContext)
}
