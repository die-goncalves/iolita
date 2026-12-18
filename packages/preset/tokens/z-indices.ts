/**
 * Copied from Chakra UI (https://github.com/chakra-ui/chakra-ui)
 * Source: https://github.com/chakra-ui/chakra-ui/blob/293136e2a890547e88bb65cf7b3edac71842dd07/packages/react/src/theme/tokens/z-indices.ts
 * Copyright (c) 2019 Chakra Systems Inc. MIT License: see THIRD-PARTY-NOTICES
 */

import { defineTokens } from '@pandacss/dev'

export const zIndices = defineTokens.zIndex({
	hide: { value: -1 },
	base: { value: 0 },
	docked: { value: 10 },
	dropdown: { value: 1000 },
	sticky: { value: 1100 },
	banner: { value: 1200 },
	overlay: { value: 1300 },
	modal: { value: 1400 },
	popover: { value: 1500 },
	skipNav: { value: 1600 },
	toast: { value: 1700 },
	tooltip: { value: 1800 },
	max: { value: 2147483647 }
})
