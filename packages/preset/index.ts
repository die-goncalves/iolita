import { definePreset } from '@pandacss/dev'
import { keyframes } from './keyframes'
import recipes from './recipes'
import slotRecipes from './slot-recipes'
import tokens from './tokens'

const preset = definePreset({
	name: '@iolita/preset',
	conditions: {
		extend: {
			notDisabled:
				'&:not(:is(:disabled, [disabled], [data-disabled], [aria-disabled=true]))'
		}
	},
	theme: {
		extend: {
			keyframes,
			recipes: {
				button: recipes.buttonRecipe
			},
			slotRecipes: {
				checkbox: slotRecipes.checkboxSlotRecipe,
				dialog: slotRecipes.dialogSlotRecipe,
				menu: slotRecipes.menuSlotRecipe,
				popover: slotRecipes.popoverSlotRecipe,
				radioGroup: slotRecipes.radioGroupSlotRecipe,
				select: slotRecipes.selectSlotRecipe,
				textInput: slotRecipes.textInputRecipe,
				tooltip: slotRecipes.tooltipSlotRecipe
			},
			tokens: {
				easings: tokens.easings,
				zIndex: tokens.zIndices
			}
		}
	}
})

export default preset
