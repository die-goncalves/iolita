import type { OptionItemProps } from '@zag-js/menu'
import { createContext, type ReactNode, useContext } from 'react'

export type MenuOptionItemContextProps = OptionItemProps | null
const MenuOptionItemContext = createContext<MenuOptionItemContextProps>(null)
MenuOptionItemContext.displayName = 'MenuOptionItemContext'

type MenuOptionItemProviderProps = {
	value: OptionItemProps
	children: ReactNode
}
export function MenuOptionItemProvider({
	value,
	children
}: MenuOptionItemProviderProps) {
	return (
		<MenuOptionItemContext.Provider value={value}>
			{children}
		</MenuOptionItemContext.Provider>
	)
}

export function useMenuOptionItemContext() {
	const ctx = useContext(MenuOptionItemContext)
	if (!ctx) {
		throw new Error(
			'useMenuOptionItemContext must be used within <Menu.OptionItem />'
		)
	}
	return ctx
}
