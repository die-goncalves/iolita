import type { Api, Machine, Props } from '@zag-js/popover'
import type { DefaultPropKeys } from '../../types/infer-types'

export type PropsWithDefault = DefaultPropKeys<Machine>

export type UsePopoverProps = Omit<Props, 'id'> & { id?: string }

export type UsePopoverReturn = Api
