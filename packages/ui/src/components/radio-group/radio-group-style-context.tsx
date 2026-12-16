import type { radioGroup } from '@iolita/styled-system/recipes'
import { createContext, type ReactNode, useContext } from 'react'

export type RadioGroupStyle = ReturnType<typeof radioGroup>

export type RadioGroupStyleContextProps = RadioGroupStyle | null
export const RadioGroupStyleContext =
	createContext<RadioGroupStyleContextProps>(null)
RadioGroupStyleContext.displayName = 'RadioGroupStyleContext'

type RadioGroupProviderProps = { value: RadioGroupStyle; children: ReactNode }
export function RadioGroupStyleProvider({
	value,
	children
}: RadioGroupProviderProps) {
	return (
		<RadioGroupStyleContext.Provider value={value}>
			{children}
		</RadioGroupStyleContext.Provider>
	)
}

export function useRadioGroupStyleContext() {
	const ctx = useContext(RadioGroupStyleContext)
	if (!ctx) {
		throw new Error(
			'useRadioGroupStyleContext must be used within <RadioGroup.Root />'
		)
	}
	return ctx
}
