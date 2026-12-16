import type { dialog } from '@iolita/styled-system/recipes'
import { createContext, type ReactNode, useContext } from 'react'

export type DialogStyle = ReturnType<typeof dialog>

export type DialogStyleContextProps = DialogStyle | null
export const DialogStyleContext = createContext<DialogStyleContextProps>(null)
DialogStyleContext.displayName = 'DialogStyleContext'

type DialogProviderProps = {
	value: DialogStyle
	children: ReactNode
}
export function DialogStyleProvider({ value, children }: DialogProviderProps) {
	return (
		<DialogStyleContext.Provider value={value}>
			{children}
		</DialogStyleContext.Provider>
	)
}

export function useDialogStyleContext() {
	const ctx = useContext(DialogStyleContext)
	if (!ctx) {
		throw new Error('useDialogStyleContext must be used within <Dialog.Root />')
	}
	return ctx
}
