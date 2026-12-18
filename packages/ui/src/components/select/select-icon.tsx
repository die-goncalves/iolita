/**
 * Portions adapted from Google Fonts Icons (https://fonts.google.com/icons)
 * Sources (Sharp, FILL 0, wght 400, GRAD 0, opsz 48):
 *  - keyboard_arrow_down: https://fonts.google.com/icons?icon.color=%23000000&selected=Material+Symbols+Sharp:keyboard_arrow_down:FILL@0;wght@400;GRAD@0;opsz@48
 *  - close: https://fonts.google.com/icons?icon.color=%23000000&selected=Material+Symbols+Sharp:close:FILL@0;wght@400;GRAD@0;opsz@48
 *  - check: https://fonts.google.com/icons?icon.color=%23000000&selected=Material+Symbols+Sharp:check:FILL@0;wght@400;GRAD@0;opsz@48
 * Copyright Google LLC. Apache License 2.0: see THIRD-PARTY-NOTICES
 * Changes: removed fixed width/height; added preserveAspectRatio, aria-hidden
 *   and fill="currentColor"; wrapped as React components. IndicatorIcon:
 *   keyboard_arrow_down; ClearTriggerIcon: close; ItemIndicatorIcon: check.
 */

export function IndicatorIcon() {
	return (
		<svg
			xmlns="http://www.w3.org/2000/svg"
			viewBox="0 0 48 48"
			preserveAspectRatio="xMidYMid meet"
			aria-hidden="true"
			fill="currentColor"
		>
			<path d="M24,30.8l-12-12l2.15-2.15L24,26.5l9.85-9.85L36,18.8l-12,12Z" />
		</svg>
	)
}

export function ClearTriggerIcon() {
	return (
		<svg
			xmlns="http://www.w3.org/2000/svg"
			viewBox="0 0 48 48"
			preserveAspectRatio="xMidYMid meet"
			aria-hidden="true"
			fill="currentColor"
		>
			<path d="M12.45,37.65l-2.1-2.1L21.9,24L10.35,12.45l2.1-2.1L24,21.9L35.55,10.35l2.1,2.1L26.1,24L37.65,35.55l-2.1,2.1L24,26.1L12.45,37.65Z" />
		</svg>
	)
}

export function ItemIndicatorIcon() {
	return (
		<svg
			xmlns="http://www.w3.org/2000/svg"
			viewBox="0 0 48 48"
			preserveAspectRatio="xMidYMid meet"
			aria-hidden="true"
			fill="currentColor"
		>
			<path d="M18.9,35.7L7.7,24.5l2.15-2.15L18.9,31.4L38.1,12.2l2.15,2.15L18.9,35.7Z" />
		</svg>
	)
}
