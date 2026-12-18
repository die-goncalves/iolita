import { createContext, type ReactNode, useContext } from 'react'
import type { UseMenuReturn } from './menu.types'

export type MenuContextProps = UseMenuReturn['api'] | null
export const MenuContext = createContext<MenuContextProps>(null)
MenuContext.displayName = 'MenuContext'

type MenuProviderProps = {
	children: ReactNode
	value: UseMenuReturn['api']
}
export function MenuProvider({ children, value }: MenuProviderProps) {
	return <MenuContext.Provider value={value}>{children}</MenuContext.Provider>
}

export function useMenuContext() {
	const ctx = useContext(MenuContext)
	if (!ctx) {
		throw new Error('useMenuContext must be used within <Menu.Root />')
	}
	return ctx
}
