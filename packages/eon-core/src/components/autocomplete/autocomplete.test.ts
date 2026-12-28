import { describe, expect, it } from 'vitest';
import { EonAutocomplete } from './autocomplete';

describe('EonAutocomplete', () => {
  it('has default values', () => {
    const component = new EonAutocomplete();
    expect(component.name).toBe('');
    expect(component.required).toBe(false);
    expect(component.invalid).toBe(false);
    expect(component.errorText).toBe('');
    expect(component.label).toBe('');
    expect(component.placeholder).toBe('Start typing');
    expect(component.noDataText).toBe('No matching suggestions');
    expect(component.suggestions).toBe('');
    expect(component.value).toBe('');
    expect(component.clearButton).toBe(false);
    expect(component.showClearButton).toBe(false);
    expect(component.disabled).toBe(false);
    expect(component.opened).toBe(false);
    expect(component.openOnFieldClick).toBe(true);
    expect(component.minSearchLength).toBe(0);
    expect(component.showDataBeforeSearch).toBe(true);
    expect(component.acceptCustomValue).toBe(false);
  });

  it('sets name property', () => {
    const component = new EonAutocomplete();
    component.name = 'test-value';
    expect(component.name).toBe('test-value');
  });

  it('sets required property', () => {
    const component = new EonAutocomplete();
    component.required = true;
    expect(component.required).toBe(true);
  });

  it('sets invalid property', () => {
    const component = new EonAutocomplete();
    component.invalid = true;
    expect(component.invalid).toBe(true);
  });

  it('sets errorText property', () => {
    const component = new EonAutocomplete();
    component.errorText = 'test-value';
    expect(component.errorText).toBe('test-value');
  });

  it('sets label property', () => {
    const component = new EonAutocomplete();
    component.label = 'test-value';
    expect(component.label).toBe('test-value');
  });

  it('sets placeholder property', () => {
    const component = new EonAutocomplete();
    component.placeholder = 'test-value';
    expect(component.placeholder).toBe('test-value');
  });

  it('sets noDataText property', () => {
    const component = new EonAutocomplete();
    component.noDataText = 'test-value';
    expect(component.noDataText).toBe('test-value');
  });

  it('sets suggestions property', () => {
    const component = new EonAutocomplete();
    component.suggestions = 'test-value';
    expect(component.suggestions).toBe('test-value');
  });

  it('sets value property', () => {
    const component = new EonAutocomplete();
    component.value = 'test-value';
    expect(component.value).toBe('test-value');
  });

  it('sets clearButton property', () => {
    const component = new EonAutocomplete();
    component.clearButton = true;
    expect(component.clearButton).toBe(true);
  });

  it('sets showClearButton property', () => {
    const component = new EonAutocomplete();
    component.showClearButton = true;
    expect(component.showClearButton).toBe(true);
  });

  it('sets disabled property', () => {
    const component = new EonAutocomplete();
    component.disabled = true;
    expect(component.disabled).toBe(true);
  });

  it('sets opened property', () => {
    const component = new EonAutocomplete();
    component.opened = true;
    expect(component.opened).toBe(true);
  });

  it('sets openOnFieldClick property', () => {
    const component = new EonAutocomplete();
    component.openOnFieldClick = true;
    expect(component.openOnFieldClick).toBe(true);
  });

  it('sets minSearchLength property', () => {
    const component = new EonAutocomplete();
    component.minSearchLength = 999;
    expect(component.minSearchLength).toBe(999);
  });

  it('sets showDataBeforeSearch property', () => {
    const component = new EonAutocomplete();
    component.showDataBeforeSearch = true;
    expect(component.showDataBeforeSearch).toBe(true);
  });

  it('sets acceptCustomValue property', () => {
    const component = new EonAutocomplete();
    component.acceptCustomValue = true;
    expect(component.acceptCustomValue).toBe(true);
  });

});
