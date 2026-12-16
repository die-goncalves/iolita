import type { menu } from '@iolita/styled-system/recipes'
import { createContext, type ReactNode, useContext } from 'react'

export type MenuStyle = ReturnType<typeof menu>

export type MenuStyleContextProps = MenuStyle | null
export const MenuStyleContext = createContext<MenuStyleContextProps>(null)
MenuStyleContext.displayName = 'MenuStyleContext'

type MenuProviderProps = { value: MenuStyle; children: ReactNode }
export function MenuStyleProvider({ value, children }: MenuProviderProps) {
	return (
		<MenuStyleContext.Provider value={value}>
			{children}
		</MenuStyleContext.Provider>
	)
}

export function useMenuStyleContext() {
	const ctx = useContext(MenuStyleContext)
	if (!ctx) {
		throw new Error('useMenuStyleContext must be used within <Menu.Root />')
	}
	return ctx
}
