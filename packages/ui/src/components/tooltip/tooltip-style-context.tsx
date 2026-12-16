import type { tooltip } from '@iolita/styled-system/recipes'
import { createContext, type ReactNode, useContext } from 'react'

export type TooltipStyle = ReturnType<typeof tooltip>

export type TooltipStyleContextProps = TooltipStyle | null
export const TooltipStyleContext = createContext<TooltipStyleContextProps>(null)
TooltipStyleContext.displayName = 'TooltipStyleContext'

type TooltipProviderProps = { value: TooltipStyle; children: ReactNode }
export function TooltipStyleProvider({
	value,
	children
}: TooltipProviderProps) {
	return (
		<TooltipStyleContext.Provider value={value}>
			{children}
		</TooltipStyleContext.Provider>
	)
}

export function useTooltipStyleContext() {
	const ctx = useContext(TooltipStyleContext)
	if (!ctx) {
		throw new Error(
			'useTooltipStyleContext must be used within <Tooltip.Root />'
		)
	}
	return ctx
}
