/**
 * Copied from Ark (https://github.com/chakra-ui/ark)
 * Source: https://github.com/chakra-ui/ark/blob/287e6f010cd940f7ced32440770d09289f350bea/packages/react/src/utils/use-effect-once.ts
 * Copyright (c) 2024 Chakra Systems Inc. MIT License: see THIRD-PARTY-NOTICES
 */

import { type EffectCallback, useEffect, useRef } from 'react'

export const useEffectOnce = (cb: EffectCallback) => {
	const savedCallback = useRef(cb)
	const effectGuard = useRef(false)

	useEffect(() => {
		savedCallback.current = cb
	})

	useEffect(() => {
		if (effectGuard.current !== true) {
			effectGuard.current = true
			savedCallback.current()
		}
	}, [])
}
