# eon-popover



<!-- Auto Generated Below -->


## Properties

| Property              | Attribute                | Description | Type                                     | Default            |
| --------------------- | ------------------------ | ----------- | ---------------------------------------- | ------------------ |
| `closeOnOutsideClick` | `close-on-outside-click` |             | `boolean`                                | `true`             |
| `description`         | `description`            |             | `string`                                 | `''`               |
| `heading`             | `heading`                |             | `string`                                 | `''`               |
| `label`               | `label`                  |             | `string`                                 | `'Popover'`        |
| `offset`              | `offset`                 |             | `number`                                 | `8`                |
| `open`                | `open`                   |             | `boolean`                                | `false`            |
| `placement`           | `placement`              |             | `"bottom" \| "left" \| "right" \| "top"` | `'bottom'`         |
| `renderInViewport`    | `render-in-viewport`     |             | `boolean`                                | `false`            |
| `showArrow`           | `show-arrow`             |             | `boolean`                                | `true`             |
| `showCloseButton`     | `show-close-button`      |             | `boolean`                                | `true`             |
| `triggerLabel`        | `trigger-label`          |             | `string`                                 | `'Toggle popover'` |
| `triggerMode`         | `trigger-mode`           |             | `"click" \| "hover"`                     | `'click'`          |
| `width`               | `width`                  |             | `string`                                 | `''`               |


## Methods

### `hide() => Promise<void>`



#### Returns

Type: `Promise<void>`



### `show() => Promise<void>`



#### Returns

Type: `Promise<void>`




## Slots

| Slot        | Description      |
| ----------- | ---------------- |
|             | The default slot |
| `"trigger"` |                  |


## Shadow Parts

| Part               | Description |
| ------------------ | ----------- |
| `"base"`           |             |
| `"body"`           |             |
| `"dismiss-button"` |             |
| `"header"`         |             |
| `"panel"`          |             |
| `"trigger"`        |             |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
