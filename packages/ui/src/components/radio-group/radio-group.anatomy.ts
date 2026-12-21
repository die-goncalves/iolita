import { anatomy } from '@zag-js/radio-group'

export const parts = anatomy
	.extendWith('errorText', 'itemIndicator', 'supportingText')
	.build()

export type Parts = keyof typeof parts
