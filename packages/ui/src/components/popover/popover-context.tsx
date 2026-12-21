import { createContext, type ReactNode, useContext } from 'react'
import type { UsePopoverReturn } from './popover.types'

export type PopoverContextProps = UsePopoverReturn | null
export const PopoverContext = createContext<PopoverContextProps>(null)
PopoverContext.displayName = 'PopoverContext'

type PopoverProviderProps = { value: UsePopoverReturn; children: ReactNode }
export function PopoverProvider({ children, value }: PopoverProviderProps) {
	return (
		<PopoverContext.Provider value={value}>{children}</PopoverContext.Provider>
	)
}

export function usePopoverContext() {
	const ctx = useContext(PopoverContext)
	if (!ctx) {
		throw new Error('usePopoverContext must be used within <Popover.Root />')
	}
	return ctx
}
