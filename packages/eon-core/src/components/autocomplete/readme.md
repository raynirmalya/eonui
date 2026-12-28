# eon-autocomplete



<!-- Auto Generated Below -->


## Properties

| Property               | Attribute                 | Description | Type                                                     | Default                     |
| ---------------------- | ------------------------- | ----------- | -------------------------------------------------------- | --------------------------- |
| `acceptCustomValue`    | `accept-custom-value`     |             | `boolean`                                                | `false`                     |
| `clearButton`          | `clear-button`            |             | `boolean`                                                | `false`                     |
| `disabled`             | `disabled`                |             | `boolean`                                                | `false`                     |
| `errorText`            | `error-text`              |             | `string`                                                 | `''`                        |
| `invalid`              | `invalid`                 |             | `boolean`                                                | `false`                     |
| `label`                | `label`                   |             | `string`                                                 | `''`                        |
| `minSearchLength`      | `min-search-length`       |             | `number`                                                 | `0`                         |
| `name`                 | `name`                    |             | `string`                                                 | `''`                        |
| `noDataText`           | `no-data-text`            |             | `string`                                                 | `'No matching suggestions'` |
| `openOnFieldClick`     | `open-on-field-click`     |             | `boolean`                                                | `true`                      |
| `opened`               | `opened`                  |             | `boolean`                                                | `false`                     |
| `placeholder`          | `placeholder`             |             | `string`                                                 | `'Start typing'`            |
| `required`             | `required`                |             | `boolean`                                                | `false`                     |
| `searchMode`           | `search-mode`             |             | `"contains" \| "equals" \| "startsWith" \| "startswith"` | `'contains'`                |
| `showClearButton`      | `show-clear-button`       |             | `boolean`                                                | `false`                     |
| `showDataBeforeSearch` | `show-data-before-search` |             | `boolean`                                                | `true`                      |
| `suggestions`          | `suggestions`             |             | `string`                                                 | `''`                        |
| `value`                | `value`                   |             | `string`                                                 | `''`                        |


## Events

| Event                 | Description | Type                              |
| --------------------- | ----------- | --------------------------------- |
| `eonClosed`           |             | `CustomEvent<void>`               |
| `eonCustomItemCreate` |             | `CustomEvent<{ value: string; }>` |
| `eonInput`            |             | `CustomEvent<{ value: string; }>` |
| `eonOpened`           |             | `CustomEvent<void>`               |
| `eonSelect`           |             | `CustomEvent<{ value: string; }>` |


## Shadow Parts

| Part        | Description |
| ----------- | ----------- |
| `"base"`    |             |
| `"clear"`   |             |
| `"control"` |             |
| `"option"`  |             |
| `"panel"`   |             |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
