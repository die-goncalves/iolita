import { anatomy } from '@zag-js/tooltip'

export const parts = anatomy
	.extendWith('body', 'scrollArea', 'scrollAreaViewport')
	.build()

export type Parts = keyof typeof parts
