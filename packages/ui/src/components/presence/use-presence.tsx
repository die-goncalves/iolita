import { connect, machine } from '@zag-js/presence'
import { normalizeProps, useMachine } from '@zag-js/react'
import type {
	PresenceApi,
	UsePresenceProps,
	UsePresenceReturn
} from './presence.types'

export const usePresence = ({
	unmountOnExit,
	...props
}: UsePresenceProps): UsePresenceReturn => {
	const { present, ...machineProps } = props

	const service = useMachine(machine, { present, ...machineProps })

	const api = connect(service, normalizeProps)

	const getPresenceProps: PresenceApi['getPresenceProps'] = ({
		activity
	} = {}) => ({
		'data-state': api.skip ? undefined : present ? 'open' : 'closed',
		hidden: activity ? false : !api.present
	})

	const shouldUnmount = !api.present && Boolean(unmountOnExit)

	return {
		...api,
		getPresenceProps,
		shouldUnmount,
		unmountOnExit
	}
}
