import { createContext, type ReactNode, useContext } from 'react'
import type { UsePresenceReturn } from './presence.types'

export type PresenceContextProps = UsePresenceReturn | null
export const PresenceContext = createContext<PresenceContextProps>(null)
PresenceContext.displayName = 'PresenceContext'

type PresenceProviderProps = { value: UsePresenceReturn; children: ReactNode }
export function PresenceProvider({ children, value }: PresenceProviderProps) {
	return (
		<PresenceContext.Provider value={value}>
			{children}
		</PresenceContext.Provider>
	)
}

export function usePresenceContext() {
	const ctx = useContext(PresenceContext)
	if (!ctx) {
		throw new Error('usePresenceContext must be used within <Presence.Root />')
	}
	return ctx
}
