import { createContext, type ReactNode, useContext } from 'react'
import type { UseRadioGroupReturn } from './radio-group.types'

export type RadioGroupContextProps = UseRadioGroupReturn | null
export const RadioGroupContext = createContext<RadioGroupContextProps>(null)
RadioGroupContext.displayName = 'RadioGroupContext'

type RadioGroupProviderProps = {
	value: UseRadioGroupReturn
	children: ReactNode
}
export function RadioGroupProvider({
	children,
	value
}: RadioGroupProviderProps) {
	return (
		<RadioGroupContext.Provider value={value}>
			{children}
		</RadioGroupContext.Provider>
	)
}

export function useRadioGroupContext() {
	const ctx = useContext(RadioGroupContext)
	if (!ctx) {
		throw new Error(
			'useRadioGroupContext must be used within <RadioGroup.Root />'
		)
	}
	return ctx
}
