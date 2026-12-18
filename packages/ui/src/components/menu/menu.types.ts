import type { Api, Machine, Props, Service } from '@zag-js/menu'
import type { PropTypes } from '@zag-js/react'
import type { DefaultPropKeys, UserProps } from '../../types/infer-types'

export type MenuUserProps = UserProps<Machine>

export type PropsWithDefault = DefaultPropKeys<Machine>

type MenuApi<T extends PropTypes = PropTypes> = Api<T> & {
	getSurfaceProps: () => T['element']
}

export type UseMenuProps = Omit<Props, 'id'> & { id?: string }

export type UseMenuReturn<T extends PropTypes = PropTypes> = {
	api: MenuApi<T>
	service: Service
}
