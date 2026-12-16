import type { DialogVariantProps } from '@iolita/styled-system/recipes'
import { createContext, type ReactNode, useContext } from 'react'

export type DialogVariantContextProps = DialogVariantProps | null
export const DialogVariantContext =
	createContext<DialogVariantContextProps>(null)
DialogVariantContext.displayName = 'DialogVariantContext'

type DialogProviderProps = {
	value: DialogVariantProps
	children: ReactNode
}
export function DialogVariantProvider({
	value,
	children
}: DialogProviderProps) {
	return (
		<DialogVariantContext.Provider value={value}>
			{children}
		</DialogVariantContext.Provider>
	)
}

export function useDialogVariantContext() {
	const ctx = useContext(DialogVariantContext)
	if (!ctx) {
		throw new Error(
			'useDialogVariantContext must be used within <Dialog.Root />'
		)
	}
	return ctx
}
