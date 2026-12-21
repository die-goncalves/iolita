import { anatomy } from '@zag-js/menu'

export const parts = anatomy.extendWith('surface').build()

export type Parts = keyof typeof parts
