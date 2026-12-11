---
"@iolita/preset": minor
"@iolita/ui": minor
---

Added **Select** component for choosing one or multiple options from a dropdown list.

- **Preset**: Added `select` slot recipe covering `root`, `control`, `label`, `trigger`, `valueText`, `clearTrigger`, `indicator`, `positioner`, `content`, `list`, `item`, `itemGroup`, `itemGroupLabel`, `itemText`, `itemIndicator`, `supportingText`, and `errorText` parts.
- **UI**: Added `Select` compound component (`Root`, `RootProvider`, `Control`, `Label`, `Trigger`, `ValueText`, `ClearTrigger`, `Indicator`, `HiddenSelect`, `Positioner`, `Content`, `List`, `Item`, `ItemGroup`, `ItemGroupLabel`, `ItemText`, `ItemIndicator`, `SupportingText`, `ErrorText`), with support for `invalid` state and automatic `aria-describedby` wiring for supporting and error texts.

  - `useSelect` exposed for building custom compositions.
  - `Root` accepts a function as `children`, exposing the current `open` state.
  - `ValueText` supports a `placeholder` prop when no value is selected.
  - Conditional rendering of `ErrorText` only when `invalid` is true.
  - Dynamic detection and linking of supporting text and error text via internal registration effects.
  - Custom scroll behavior with support for groups and content animation.

  ```tsx
  <Select.Root collection="{collection}">
    <Select.Label>Label</Select.Label>
    <Select.Control>
      <Select.Trigger>
        <Select.ValueText placeholder="Select an option"/>
      </Select.Trigger>
			<Select.ClearTrigger />
			<Select.Indicator />
    </Select.Control>
    <Select.SupportingText>Supporting text</Select.SupportingText>
    <Select.ErrorText>Error text</Select.ErrorText>
    <Select.Positioner>
      <Select.Content>
        <Select.Item item="{item}">
          <Select.ItemIndicator/>
          <Select.ItemText>{item.label}</Select.ItemText>
        </Select.Item>
      </Select.Content>
    </Select.Positioner>
    <Select.HiddenSelect/>
  </Select.Root>
  ```