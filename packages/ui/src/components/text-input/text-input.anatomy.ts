import { createAnatomy } from '@zag-js/anatomy'

export const parts = createAnatomy('text-input')
	.parts('errorText', 'input', 'label', 'root', 'supportingText')
	.build()

export type Parts = keyof typeof parts
