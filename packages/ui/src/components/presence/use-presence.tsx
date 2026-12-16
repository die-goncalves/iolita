import {
	type Api,
	props as baseProps,
	connect,
	type Machine,
	machine,
	type Props
} from '@zag-js/presence'
import { normalizeProps, useMachine } from '@zag-js/react'
import type { UserProps } from '../../types/infer-types'

export type PresenceUserProps = UserProps<Machine>

type PresenceApi = Api & {
	getPresenceProps: (props?: { activity?: boolean | undefined }) => {
		'data-state'?: 'open' | 'closed' | undefined
		hidden?: boolean | undefined
	}
	shouldUnmount: boolean
	unmountOnExit?: boolean | undefined
}

export type UsePresenceReturn = PresenceApi

export type UsePresenceProps = Props & {
	unmountOnExit?: boolean | undefined
}

export const propKeys: (keyof UsePresenceProps)[] = [
	...baseProps,
	'unmountOnExit'
]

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
