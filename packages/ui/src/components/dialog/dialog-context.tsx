import { createContext, type ReactNode, useContext } from 'react'
import type { UseDialogReturn } from './dialog.types'

export type DialogContextProps = UseDialogReturn | null
export const DialogContext = createContext<DialogContextProps>(null)
DialogContext.displayName = 'DialogContext'

type DialogProviderProps = { children: ReactNode; value: UseDialogReturn }
export function DialogProvider({ children, value }: DialogProviderProps) {
	return (
		<DialogContext.Provider value={value}>{children}</DialogContext.Provider>
	)
}

export function useDialogContext() {
	const ctx = useContext(DialogContext)
	if (!ctx) {
		throw new Error('useDialogContext must be used within <Dialog.Root />')
	}
	return ctx
}
