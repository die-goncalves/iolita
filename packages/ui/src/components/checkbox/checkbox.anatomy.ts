import { anatomy } from '@zag-js/checkbox'

export const parts = anatomy
	.extendWith('group', 'groupLabel', 'groupSupportingText', 'groupErrorText')
	.build()
