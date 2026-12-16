import type { popover } from '@iolita/styled-system/recipes'
import { createContext, type ReactNode, useContext } from 'react'

export type PopoverStyle = ReturnType<typeof popover>

export type PopoverStyleContextProps = PopoverStyle | null
export const PopoverStyleContext = createContext<PopoverStyleContextProps>(null)
PopoverStyleContext.displayName = 'PopoverStyleContext'

type PopoverProviderProps = { value: PopoverStyle; children: ReactNode }
export function PopoverStyleProvider({
	value,
	children
}: PopoverProviderProps) {
	return (
		<PopoverStyleContext.Provider value={value}>
			{children}
		</PopoverStyleContext.Provider>
	)
}

export function usePopoverStyleContext() {
	const ctx = useContext(PopoverStyleContext)
	if (!ctx) {
		throw new Error(
			'usePopoverStyleContext must be used within <Popover.Root />'
		)
	}
	return ctx
}
