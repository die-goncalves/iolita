import { createContext, type ReactNode, useContext } from 'react'
import type { UseTooltipReturn } from './tooltip.types'

export type TooltipContextProps = UseTooltipReturn | null
export const TooltipContext = createContext<TooltipContextProps>(null)
TooltipContext.displayName = 'TooltipContext'

type TooltipProviderProps = { children: ReactNode; value: UseTooltipReturn }
export function TooltipProvider({ children, value }: TooltipProviderProps) {
	return (
		<TooltipContext.Provider value={value}>{children}</TooltipContext.Provider>
	)
}

export function useTooltipContext() {
	const ctx = useContext(TooltipContext)
	if (!ctx) {
		throw new Error('useTooltipContext must be used within <Tooltip.Root />')
	}
	return ctx
}
