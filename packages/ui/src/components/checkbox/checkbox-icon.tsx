/**
 * Adapted from Google Fonts Icons (https://fonts.google.com/icons)
 * Source (Sharp, FILL 0, wght 400, GRAD 0, opsz 48):
 *  - check_box: https://fonts.google.com/icons?icon.color=%23000000&selected=Material+Symbols+Sharp:check_box:FILL@0;wght@400;GRAD@0;opsz@48
 * Copyright Google LLC. Apache License 2.0: see THIRD-PARTY-NOTICES
 * Changes: removed fixed width/height; added preserveAspectRatio, aria-hidden
 *   and fill="currentColor"; wrapped as React component; split the single
 *   path into two: the box (path-box, redrawn as a plain outline path) and the
 *   check (path-check), which was replaced by a stroked polyline (stroke,
 *   strokeWidth 3.04, pathLength normalized to 1) so the check can be animated.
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
			<path
				id="path-box"
				d="M 6 6 L 6 42 L 42 42 L 42 6 L 6 6 z M 9 9 L 39 9 L 39 39 L 9 39 L 9 9 z "
			/>
			<path
				id="path-check"
				pathLength={1}
				d="M 13.925,22.775 20.95,29.8 34.325,16.425"
				fill="none"
				stroke="currentColor"
				strokeWidth={3.04}
			/>
		</svg>
	)
}
