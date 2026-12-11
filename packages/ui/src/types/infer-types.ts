import type { Machine, MachineSchema } from '@zag-js/core'

export type Schema<T> =
	T extends Machine<infer S extends MachineSchema> ? S : never

export type SchemaProps<T> = Schema<T>['props']

export type UserProps<T> = Partial<SchemaProps<T>>

type RequiredProps<T> = {
	[K in keyof T]-?: Partial<Pick<T, K>> extends Pick<T, K> ? never : K
}[keyof T]

export type DefaultPropKeys<T> = RequiredProps<SchemaProps<T>>
