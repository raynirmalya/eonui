# eon-vector-map



<!-- Auto Generated Below -->


## Properties

| Property       | Attribute       | Description | Type                                  | Default                                                                                                                                                |
| -------------- | --------------- | ----------- | ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `allowZoom`    | `allow-zoom`    |             | `boolean`                             | `true`                                                                                                                                                 |
| `heading`      | `heading`       |             | `string`                              | `'Nominal GDP'`                                                                                                                                        |
| `items`        | `items`         |             | `string`                              | `'Canada\|5200000;Greenland\|90000;Brazil\|2100000;Europe\|3900000;Africa\|1200000;Russia\|2500000;China\|18000000;India\|3700000;Australia\|1700000'` |
| `legendMode`   | `legend-mode`   |             | `"buckets" \| "top-regions"`          | `'buckets'`                                                                                                                                            |
| `legendTitle`  | `legend-title`  |             | `string`                              | `'Legend'`                                                                                                                                             |
| `markers`      | `markers`       |             | `string`                              | `'Toronto\|170\|160;London\|452\|170;Shanghai\|720\|262;Sydney\|810\|446'`                                                                             |
| `routes`       | `routes`        |             | `string`                              | `'Atlantic corridor\|170\|160\|452\|170;Growth route\|452\|170\|720\|262;Pacific route\|720\|262\|810\|446'`                                           |
| `showControls` | `show-controls` |             | `boolean`                             | `true`                                                                                                                                                 |
| `showLabels`   | `show-labels`   |             | `boolean`                             | `true`                                                                                                                                                 |
| `showLegend`   | `show-legend`   |             | `boolean`                             | `true`                                                                                                                                                 |
| `showMarkers`  | `show-markers`  |             | `boolean`                             | `true`                                                                                                                                                 |
| `showRoutes`   | `show-routes`   |             | `boolean`                             | `true`                                                                                                                                                 |
| `subtitle`     | `subtitle`      |             | `string`                              | `'in millions of US dollars'`                                                                                                                          |
| `valueFormat`  | `value-format`  |             | `"compact" \| "currency" \| "number"` | `'compact'`                                                                                                                                            |


## Events

| Event       | Description | Type                                            |
| ----------- | ----------- | ----------------------------------------------- |
| `eonSelect` |             | `CustomEvent<{ name: string; value: number; }>` |


## Shadow Parts

| Part        | Description |
| ----------- | ----------- |
| `"base"`    |             |
| `"header"`  |             |
| `"legend"`  |             |
| `"panel"`   |             |
| `"tooltip"` |             |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
