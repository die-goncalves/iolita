import { anatomy } from '@zag-js/select'

export const parts = anatomy.extendWith('errorText', 'supportingText').build()

export type Parts = keyof typeof parts
