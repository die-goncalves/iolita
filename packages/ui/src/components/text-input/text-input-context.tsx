import { createContext, type ReactNode, useContext } from 'react'
import type { UseTextInputReturn } from './text-input.types'

export type TextInputContextProps = UseTextInputReturn | null
export const TextInputContext = createContext<TextInputContextProps>(null)
TextInputContext.displayName = 'TextInputContext'

type TextInputProviderProps = { children: ReactNode; value: UseTextInputReturn }
export function TextInputProvider({ children, value }: TextInputProviderProps) {
	return (
		<TextInputContext.Provider value={value}>
			{children}
		</TextInputContext.Provider>
	)
}

export function useTextInputContext() {
	const ctx = useContext(TextInputContext)
	if (!ctx) {
		throw new Error(
			'useTextInputContext must be used within <TextInput.Root />'
		)
	}
	return ctx
}
