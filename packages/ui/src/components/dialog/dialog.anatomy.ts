import { anatomy } from '@zag-js/dialog'

export const parts = anatomy.extendWith('action', 'headline').build()

export type Parts = keyof typeof parts
