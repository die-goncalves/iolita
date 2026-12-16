import type { checkbox } from '@iolita/styled-system/recipes'
import { createContext, type ReactNode, useContext } from 'react'

export type CheckboxStyle = ReturnType<typeof checkbox>

export type CheckboxStyleContextProps = CheckboxStyle | null
export const CheckboxStyleContext =
	createContext<CheckboxStyleContextProps>(null)
CheckboxStyleContext.displayName = 'CheckboxStyleContext'

type CheckboxProviderProps = {
	value: CheckboxStyle
	children: ReactNode
}
export function CheckboxStyleProvider({
	value,
	children
}: CheckboxProviderProps) {
	return (
		<CheckboxStyleContext.Provider value={value}>
			{children}
		</CheckboxStyleContext.Provider>
	)
}

export function useCheckboxStyleContext() {
	const ctx = useContext(CheckboxStyleContext)
	if (!ctx) {
		throw new Error(
			'useCheckboxStyleContext must be used within <Checkbox.Root />'
		)
	}
	return ctx
}
