import type { Api, Props } from '@zag-js/presence'

export type PresenceApi = Api & {
	getPresenceProps: (props?: { activity?: boolean | undefined }) => {
		'data-state'?: 'open' | 'closed' | undefined
		hidden?: boolean | undefined
	}
	shouldUnmount: boolean
	unmountOnExit?: boolean | undefined
}

export type UsePresenceProps = Props & { unmountOnExit?: boolean | undefined }

export type UsePresenceReturn = PresenceApi
