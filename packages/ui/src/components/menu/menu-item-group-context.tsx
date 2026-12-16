import type { ItemGroupProps } from '@zag-js/menu'
import { createContext, useContext } from 'react'

export type MenuItemGroupContextProps = ItemGroupProps | null
export const MenuItemGroupContext =
	createContext<MenuItemGroupContextProps>(null)
MenuItemGroupContext.displayName = 'MenuItemGroupContext'

export function useMenuItemGroupContext() {
	const ctx = useContext(MenuItemGroupContext)
	if (!ctx) {
		throw new Error(
			'useMenuItemGroupContext must be used within <Menu.ItemGroup />'
		)
	}
	return ctx
}
