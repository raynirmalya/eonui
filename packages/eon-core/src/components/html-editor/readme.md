# eon-html-editor



<!-- Auto Generated Below -->


## Properties

| Property           | Attribute            | Description | Type                  | Default                                                                                                                                                                                                                                                                                                                                                                                                                             |
| ------------------ | -------------------- | ----------- | --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `disabled`         | `disabled`           |             | `boolean`             | `false`                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `errorText`        | `error-text`         |             | `string`              | `''`                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `height`           | `height`             |             | `string`              | `'30rem'`                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `invalid`          | `invalid`            |             | `boolean`             | `false`                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `name`             | `name`               |             | `string`              | `''`                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `placeholder`      | `placeholder`        |             | `string`              | `'Start writing...'`                                                                                                                                                                                                                                                                                                                                                                                                                |
| `readOnly`         | `read-only`          |             | `boolean`             | `false`                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `required`         | `required`           |             | `boolean`             | `false`                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `showSourceToggle` | `show-source-toggle` |             | `boolean`             | `true`                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `showToolbar`      | `show-toolbar`       |             | `boolean`             | `true`                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `showWordCount`    | `show-word-count`    |             | `boolean`             | `true`                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `toolbarPreset`    | `toolbar-preset`     |             | `"full" \| "minimal"` | `'full'`                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `value`            | `value`              |             | `string`              | `` ` <h1>Formatted Text Editor (HTML Editor)</h1> <p>Eon HTML Editor helps you format text, create lists, and embed links or media without leaving the design system.</p> <ul>   <li>Inline emphasis and headings</li>   <li>Links, lists, and block quotes</li>   <li>Lightweight media insertion</li> </ul> <blockquote>Use Eon HTML Editor for editorial experiences, settings pages, and knowledge workflows.</blockquote> ` `` |


## Events

| Event       | Description | Type                              |
| ----------- | ----------- | --------------------------------- |
| `eonChange` |             | `CustomEvent<{ value: string; }>` |


## Methods

### `clear() => Promise<void>`



#### Returns

Type: `Promise<void>`



### `focusEditor() => Promise<void>`



#### Returns

Type: `Promise<void>`



### `toggleSourceView() => Promise<void>`



#### Returns

Type: `Promise<void>`




## Shadow Parts

| Part        | Description |
| ----------- | ----------- |
| `"base"`    |             |
| `"editor"`  |             |
| `"footer"`  |             |
| `"toolbar"` |             |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
