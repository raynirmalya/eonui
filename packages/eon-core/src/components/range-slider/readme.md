# eon-range-slider



<!-- Auto Generated Below -->


## Properties

| Property         | Attribute          | Description | Type                                                                                           | Default     |
| ---------------- | ------------------ | ----------- | ---------------------------------------------------------------------------------------------- | ----------- |
| `currency`       | `currency`         |             | `string`                                                                                       | `'USD'`     |
| `disabled`       | `disabled`         |             | `boolean`                                                                                      | `false`     |
| `end`            | `end`              |             | `number`                                                                                       | `80`        |
| `errorText`      | `error-text`       |             | `string`                                                                                       | `''`        |
| `format`         | `format`           |             | `"accounting" \| "currency" \| "decimal" \| "fixed-point" \| "integer" \| "percent" \| "unit"` | `'decimal'` |
| `fractionDigits` | `fraction-digits`  |             | `number`                                                                                       | `-1`        |
| `helpText`       | `help-text`        |             | `string`                                                                                       | `''`        |
| `invalid`        | `invalid`          |             | `boolean`                                                                                      | `false`     |
| `label`          | `label`            |             | `string`                                                                                       | `''`        |
| `locale`         | `locale`           |             | `string`                                                                                       | `'en-US'`   |
| `max`            | `max`              |             | `number`                                                                                       | `100`       |
| `min`            | `min`              |             | `number`                                                                                       | `0`         |
| `name`           | `name`             |             | `string`                                                                                       | `''`        |
| `readOnly`       | `read-only`        |             | `boolean`                                                                                      | `false`     |
| `required`       | `required`         |             | `boolean`                                                                                      | `false`     |
| `showLabels`     | `show-labels`      |             | `boolean`                                                                                      | `false`     |
| `showRangeFill`  | `show-range-fill`  |             | `boolean`                                                                                      | `true`      |
| `showTickLabels` | `show-tick-labels` |             | `boolean`                                                                                      | `false`     |
| `showTicks`      | `show-ticks`       |             | `boolean`                                                                                      | `false`     |
| `showTooltips`   | `show-tooltips`    |             | `boolean`                                                                                      | `false`     |
| `start`          | `start`            |             | `number`                                                                                       | `20`        |
| `step`           | `step`             |             | `number`                                                                                       | `1`         |
| `tickInterval`   | `tick-interval`    |             | `number`                                                                                       | `0`         |
| `unit`           | `unit`             |             | `string`                                                                                       | `''`        |
| `valuePrefix`    | `value-prefix`     |             | `string`                                                                                       | `''`        |
| `valueSuffix`    | `value-suffix`     |             | `string`                                                                                       | `''`        |


## Events

| Event       | Description | Type                                           |
| ----------- | ----------- | ---------------------------------------------- |
| `eonChange` |             | `CustomEvent<{ start: number; end: number; }>` |


## Shadow Parts

| Part              | Description |
| ----------------- | ----------- |
| `"base"`          |             |
| `"end"`           |             |
| `"end-tooltip"`   |             |
| `"error"`         |             |
| `"fill"`          |             |
| `"help"`          |             |
| `"label"`         |             |
| `"labels"`        |             |
| `"start"`         |             |
| `"start-tooltip"` |             |
| `"ticks"`         |             |
| `"tooltips"`      |             |
| `"track"`         |             |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
