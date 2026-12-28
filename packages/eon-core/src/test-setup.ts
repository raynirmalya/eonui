import { expect, afterEach, beforeAll, afterAll } from 'vitest';
import * as components from './components';

type ComponentConfig = { tag: string; module: any };

const componentRegistry: ComponentConfig[] = [
  { tag: 'eon-accordion', module: components.Accordion },
  { tag: 'eon-action-sheet', module: components.ActionSheet },
  { tag: 'eon-alert', module: components.Alert },
  { tag: 'eon-autocomplete', module: components.Autocomplete },
  { tag: 'eon-avatar', module: components.Avatar },
  { tag: 'eon-badge', module: components.Badge },
  { tag: 'eon-breadcrumb', module: components.Breadcrumb },
  { tag: 'eon-button-group', module: components.ButtonGroup },
  { tag: 'eon-button', module: components.Button },
  { tag: 'eon-calendar', module: components.Calendar },
  { tag: 'eon-card', module: components.Card },
  { tag: 'eon-chat', module: components.Chat },
  { tag: 'eon-checkbox', module: components.Checkbox },
  { tag: 'eon-chip', module: components.Chip },
  { tag: 'eon-color-box', module: components.ColorBox },
  { tag: 'eon-combobox', module: components.Combobox },
  { tag: 'eon-context-menu', module: components.ContextMenu },
  { tag: 'eon-date-box', module: components.DateBox },
  { tag: 'eon-date-range-box', module: components.DateRangeBox },
  { tag: 'eon-dialog', module: components.Dialog },
  { tag: 'eon-divider', module: components.Divider },
  { tag: 'eon-drawer', module: components.Drawer },
  { tag: 'eon-drop-down-box', module: components.DropDownBox },
  { tag: 'eon-drop-down-button', module: components.DropDownButton },
  { tag: 'eon-dropdown-menu', module: components.DropdownMenu },
  { tag: 'eon-email-input', module: components.EmailInput },
  { tag: 'eon-empty-state', module: components.EmptyState },
  { tag: 'eon-file-manager', module: components.FileManager },
  { tag: 'eon-file-uploader', module: components.FileUploader },
  { tag: 'eon-floating-action-button', module: components.FloatingActionButton },
  { tag: 'eon-gallery', module: components.Gallery },
  { tag: 'eon-grid', module: components.Grid },
  { tag: 'eon-html-editor', module: components.HtmlEditor },
  { tag: 'eon-icon-button', module: components.IconButton },
  { tag: 'eon-input', module: components.EonInput },
  { tag: 'eon-list', module: components.List },
  { tag: 'eon-load-indicator', module: components.LoadIndicator },
  { tag: 'eon-load-panel', module: components.LoadPanel },
  { tag: 'eon-lookup', module: components.Lookup },
  { tag: 'eon-menu', module: components.Menu },
  { tag: 'eon-number-box', module: components.NumberBox },
  { tag: 'eon-pagination', module: components.Pagination },
  { tag: 'eon-popover', module: components.Popover },
  { tag: 'eon-popup', module: components.Popup },
  { tag: 'eon-progress', module: components.Progress },
  { tag: 'eon-query-builder', module: components.QueryBuilder },
  { tag: 'eon-radio-group', module: components.RadioGroup },
  { tag: 'eon-radio', module: components.Radio },
  { tag: 'eon-range-selector', module: components.RangeSelector },
  { tag: 'eon-range-slider', module: components.RangeSlider },
  { tag: 'eon-resizable', module: components.Resizable },
  { tag: 'eon-scroll-view', module: components.ScrollView },
  { tag: 'eon-section', module: components.Section },
  { tag: 'eon-select-box', module: components.SelectBox },
  { tag: 'eon-select', module: components.Select },
  { tag: 'eon-skeleton', module: components.Skeleton },
  { tag: 'eon-slider', module: components.Slider },
  { tag: 'eon-sortable', module: components.Sortable },
  { tag: 'eon-speech-to-text', module: components.SpeechToText },
  { tag: 'eon-spinner', module: components.Spinner },
  { tag: 'eon-splitter', module: components.Splitter },
  { tag: 'eon-stack', module: components.Stack },
  { tag: 'eon-stepper', module: components.Stepper },
  { tag: 'eon-surface', module: components.Surface },
  { tag: 'eon-switch', module: components.Switch },
  { tag: 'eon-tab-panel', module: components.TabPanel },
  { tag: 'eon-tabs', module: components.Tabs },
  { tag: 'eon-tag-box', module: components.TagBox },
  { tag: 'eon-textarea', module: components.EonTextarea },
  { tag: 'eon-tile-view', module: components.TileView },
  { tag: 'eon-toast', module: components.Toast },
  { tag: 'eon-toolbar', module: components.Toolbar },
  { tag: 'eon-tooltip', module: components.Tooltip },
  { tag: 'eon-tree-view', module: components.TreeNodeView },
  { tag: 'eon-unit-input', module: components.UnitInput },
  { tag: 'eon-url-input', module: components.UrlInput },
  { tag: 'eon-vector-map', module: components.VectorMap }
];

beforeAll(() => {
  if (typeof window !== 'undefined') {
    const registeredComponents = new Map<string, any>();
    
    const originalCustomElementsDefine = window.customElements.define.bind(window.customElements);
    const originalCustomElementsGet = window.customElements.get.bind(window.customElements);
    
    window.customElements.define = function(tagName: string, componentClass: any) {
      registeredComponents.set(tagName, componentClass);
      originalCustomElementsDefine(tagName, componentClass);
    } as any;
    
    window.customElements.get = function(tagName: string) {
      return registeredComponents.get(tagName) || originalCustomElementsGet(tagName);
    } as any;
    
    window.customElements.whenDefined = function(tagName: string) {
      if (registeredComponents.has(tagName) || originalCustomElementsGet(tagName)) {
        return Promise.resolve();
      }
      return Promise.resolve();
    } as any;
    
    window.customElements.upgrade = function() {} as any;
    
    const originalCreateElement = window.document.createElement.bind(window.document);
    window.document.createElement = function(tagName: string) {
      const ComponentClass = registeredComponents.get(tagName) || originalCustomElementsGet(tagName);
      if (ComponentClass) {
        return new ComponentClass() as unknown as HTMLElement;
      }
      return originalCreateElement(tagName);
    } as any;
  }
});

afterAll(() => {
  console.log('Registered components:', Array.from(window.customElements?.keys?.() || []));
});

afterEach(() => {
  document.body.innerHTML = '';
});
