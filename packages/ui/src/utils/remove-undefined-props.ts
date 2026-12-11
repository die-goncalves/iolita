export const removeUndefinedProps = <T extends object>(obj: T) => {
	const result: Record<PropertyKey, unknown> = {}

	for (const key of Reflect.ownKeys(obj)) {
		const value = obj[key as keyof T]
		if (value !== undefined) {
			result[key] = value
		}
	}

	return result as { [K in keyof T]: Exclude<T[K], undefined> }
}
