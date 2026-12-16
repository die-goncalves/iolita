import type { textInput } from '@iolita/styled-system/recipes'
import { createContext, type ReactNode, useContext } from 'react'

export type TextInputStyle = ReturnType<typeof textInput>

export type TextInputStyleContextProps = TextInputStyle | null
export const TextInputStyleContext =
	createContext<TextInputStyleContextProps>(null)
TextInputStyleContext.displayName = 'TextInputStyleContext'

type TextInputProviderProps = { value: TextInputStyle; children: ReactNode }
export function TextInputStyleProvider({
	value,
	children
}: TextInputProviderProps) {
	return (
		<TextInputStyleContext.Provider value={value}>
			{children}
		</TextInputStyleContext.Provider>
	)
}

export function useTextInputStyleContext() {
	const ctx = useContext(TextInputStyleContext)
	if (!ctx) {
		throw new Error(
			'useTextInputStyleContext must be used within <TextInput.Root />'
		)
	}
	return ctx
}
