import { defineSlotRecipe } from '@pandacss/dev'
import { anatomy } from '@zag-js/select'

const extendedAnatomy = anatomy.extendWith('errorText', 'supportingText')

export const selectSlotRecipe = defineSlotRecipe({
	slots: extendedAnatomy.keys(),
	className: 'select',
	base: {
		clearTrigger: {
			position: 'absolute',
			display: 'flex',
			alignItems: 'center',
			justifyContent: 'center',
			width: '10',
			height: '10',
			top: '2',
			right: 'calc(var(--spacing-10) + var(--spacing-2))',
			cursor: 'pointer',
			_icon: {
				width: '5',
				height: '5',
				fill: 'token(colors.violet.800)'
			},
			outlineStyle: 'none',
			outlineWidth: '2px',
			outlineOffset: '2px',
			outlineColor: 'transparent',
			_focusVisible: {
				outlineStyle: 'solid',
				outlineColor: 'token(colors.violet.800)',
				_after: {
					transitionProperty: 'background',
					transitionDuration: '200ms',
					transitionTimingFunction: 'token(easings.m3-exp-effects)'
				}
			},
			_hover: {
				_after: {
					transitionProperty: 'background',
					transitionDuration: '200ms',
					transitionTimingFunction: 'token(easings.m3-exp-effects)'
				}
			},
			_after: {
				content: '""',
				position: 'absolute',
				inset: 0,
				zIndex: -1,
				background: 'transparent',
				borderRadius: 'inherit',
				pointerEvents: 'none',
				transitionProperty: 'background',
				transitionDuration: '150ms',
				transitionTimingFunction: 'token(easings.m3-exp-fast-effects)'
			},
			color: 'token(colors.violet.800)',
			_notDisabled: {
				_hover: { _after: { background: 'token(colors.violet.800)/8' } },
				_focusVisible: {
					_after: { background: 'token(colors.violet.800)/10' }
				}
			}
		},
		content: {
			position: 'relative',
			display: 'flex',
			flexDirection: 'column',
			width: 'var(--reference-width)',
			maxHeight: 'var(--available-height)',
			zIndex: 'calc(var(--z-index-dropdown) + var(--layer-index, 0))',
			transformOrigin: 'var(--transform-origin)',
			outline: 0,
			fontSize: 'sm',
			lineHeight: 'tight',
			background: 'token(colors.white)',
			color: 'token(colors.black)',
			boxShadow: 'md',
			overflow: 'auto',
			'&:has([data-part=item-group])': {
				overflow: 'visible',
				gap: '0.5',
				background: 'transparent',
				boxShadow: 'none'
			}
		},
		control: {
			position: 'relative',
			display: 'flex',
			width: '100%'
		},
		errorText: {
			display: 'inline-block',
			color: 'token(colors.red.900)',
			textStyle: 'sm',
			marginTop: '1',
			_firstLetter: { textTransform: 'uppercase' }
		},
		indicator: {
			position: 'absolute',
			display: 'flex',
			alignItems: 'center',
			justifyContent: 'center',
			width: '10',
			height: '10',
			top: '2',
			right: '2',
			transformOrigin: 'center',
			pointerEvents: 'none',
			_open: {
				_icon: {
					transitionProperty: 'rotate',
					transitionDuration: '500ms',
					transitionTimingFunction: 'token(easings.m3-std-spatial)',
					rotate: '-180deg'
				}
			},
			_icon: {
				width: '5',
				height: '5',
				transitionProperty: 'rotate',
				transitionDuration: '350ms',
				transitionTimingFunction: 'token(easings.m3-std-fast-spatial)',
				rotate: '0deg'
			},
			_disabled: {
				opacity: 0.56
			}
		},
		item: {
			position: 'relative',
			isolation: 'isolate',
			display: 'flex',
			alignItems: 'flex-start',
			cursor: 'pointer',
			userSelect: 'none',
			padding: '3',
			marginBlock: '0.5',
			marginInline: '1',
			overflowWrap: 'anywhere',
			scrollMarginBlock: '1',
			transitionProperty: 'background',
			transitionDuration: '150ms',
			transitionTimingFunction: 'token(easings.m3-exp-fast-effects)',
			_highlighted: {
				_after: {
					transitionProperty: 'background',
					transitionDuration: '200ms',
					transitionTimingFunction: 'token(easings.m3-exp-effects)'
				}
			},
			_checked: {
				transitionProperty: 'background',
				transitionDuration: '200ms',
				transitionTimingFunction: 'token(easings.m3-exp-effects)'
			},
			_notDisabled: {
				_highlighted: { _after: { background: 'token(colors.black)/8' } },
				_checked: { background: 'token(colors.violet.800)/10' }
			},
			_after: {
				content: '""',
				position: 'absolute',
				inset: 0,
				zIndex: -1,
				background: 'transparent',
				borderRadius: 'inherit',
				pointerEvents: 'none',
				transitionProperty: 'background',
				transitionDuration: '150ms',
				transitionTimingFunction: 'token(easings.m3-exp-fast-effects)'
			},
			_disabled: {
				cursor: 'not-allowed',
				opacity: 0.56
			}
		},
		itemGroup: {
			background: 'token(colors.white)',
			color: 'token(colors.black)',
			position: 'relative',
			display: 'flex',
			flexDirection: 'column',
			boxShadow: 'md',
			overflowY: 'auto',
			overflowX: 'hidden',
			flex: '1 1 auto',
			minHeight: 'calc(var(--sizes-10) + var(--sizes-2))'
		},
		itemGroupLabel: {
			display: 'flex',
			alignItems: 'center',
			userSelect: 'none',
			paddingBlock: 'calc((var(--spacing-8) - 1lh) / 2)',
			paddingInline: '3',
			marginBlock: '0.5',
			marginInline: '1',
			opacity: 0.72
		},
		itemIndicator: {
			display: 'flex',
			alignSelf: 'start',
			padding: '0.5',
			fontSize: 'xl',
			width: '6',
			height: '6',
			color: 'token(colors.violet.800)',
			_icon: {
				width: '5',
				height: '5',
				flexShrink: 0
			},
			marginInlineEnd: '2'
		},
		itemText: {
			flexGrow: 1,
			paddingBlock: 'calc((var(--spacing-6) - 1lh) / 2)',
			transitionProperty: 'color',
			transitionDuration: '200ms',
			transitionTimingFunction: 'token(easings.m3-exp-effects)',
			_checked: {
				color: 'token(colors.violet.800)'
			}
		},
		label: {
			display: 'inline-flex',
			marginBlockEnd: '2'
		},
		list: {},
		positioner: {},
		root: {},
		supportingText: {
			textStyle: 'sm',
			marginTop: '1'
		},
		trigger: {
			position: 'relative',
			isolation: 'isolate',
			appearance: 'none',
			display: 'grid',
			gridTemplateColumns: 'repeat(1, minmax(0, 1fr)) min-content',
			gap: 'calc(2 * var(--spacing-10) + 2 * var(--spacing-2))',
			_placeholderShown: {
				gap: 'calc(var(--spacing-10) + 2 * var(--spacing-2))'
			},
			width: 'inherit',
			alignItems: 'center',
			textAlign: 'start',
			minHeight: '14',
			paddingInlineStart: '4',
			paddingBlock: '2',
			borderWidth: '2px',
			borderColor: 'token(colors.violet.800)',
			outlineStyle: 'solid',
			outlineWidth: '2px',
			outlineOffset: '2px',
			outlineColor: 'transparent',
			boxSizing: 'border-box',
			transitionProperty: 'border-color, outline-color',
			transitionDuration: '200ms',
			transitionTimingFunction: 'token(easings.m3-std-effects)',
			_focus: {
				outlineColor: 'token(colors.violet.800)'
			},
			'&:is([data-invalid], [aria-invalid=true])': {
				borderColor: 'token(colors.red.900)'
			},
			_disabled: {
				cursor: 'not-allowed',
				opacity: 0.56
			}
		},
		valueText: {
			textWrap: 'nowrap',
			textOverflow: 'ellipsis',
			lineClamp: 1
		}
	},
	jsx: [/\bSelect\.\w+\b/]
})
