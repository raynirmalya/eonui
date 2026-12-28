import { describe, expect, it } from 'vitest';
import { EonLookup } from './lookup';

describe('EonLookup', () => {
  it('has default values', () => {
    const component = new EonLookup();
    expect(component.name).toBe('');
    expect(component.label).toBe('');
    expect(component.heading).toBe('Select item');
    expect(component.noDataText).toBe('No matching results');
    expect(component.items).toBe('');
    expect(component.value).toBe('');
    expect(component.placeholder).toBe('Choose...');
    expect(component.helpText).toBe('');
    expect(component.errorText).toBe('');
    expect(component.grouped).toBe(false);
    expect(component.disabled).toBe(false);
    expect(component.readOnly).toBe(false);
    expect(component.required).toBe(false);
    expect(component.invalid).toBe(false);
    expect(component.opened).toBe(false);
    expect(component.openOnFieldClick).toBe(true);
    expect(component.searchEnabled).toBe(true);
    expect(component.searchPlaceholder).toBe('Search');
    expect(component.showClearButton).toBe(false);
    expect(component.showCancelButton).toBe(true);
    expect(component.showDropDownButton).toBe(true);
    expect(component.minSearchLength).toBe(0);
    expect(component.showDataBeforeSearch).toBe(true);
    expect(component.searchExpr).toBe('');
  });

  it('sets name property', () => {
    const component = new EonLookup();
    component.name = 'test-value';
    expect(component.name).toBe('test-value');
  });

  it('sets label property', () => {
    const component = new EonLookup();
    component.label = 'test-value';
    expect(component.label).toBe('test-value');
  });

  it('sets heading property', () => {
    const component = new EonLookup();
    component.heading = 'test-value';
    expect(component.heading).toBe('test-value');
  });

  it('sets noDataText property', () => {
    const component = new EonLookup();
    component.noDataText = 'test-value';
    expect(component.noDataText).toBe('test-value');
  });

  it('sets items property', () => {
    const component = new EonLookup();
    component.items = 'test-value';
    expect(component.items).toBe('test-value');
  });

  it('sets value property', () => {
    const component = new EonLookup();
    component.value = 'test-value';
    expect(component.value).toBe('test-value');
  });

  it('sets placeholder property', () => {
    const component = new EonLookup();
    component.placeholder = 'test-value';
    expect(component.placeholder).toBe('test-value');
  });

  it('sets helpText property', () => {
    const component = new EonLookup();
    component.helpText = 'test-value';
    expect(component.helpText).toBe('test-value');
  });

  it('sets errorText property', () => {
    const component = new EonLookup();
    component.errorText = 'test-value';
    expect(component.errorText).toBe('test-value');
  });

  it('sets grouped property', () => {
    const component = new EonLookup();
    component.grouped = true;
    expect(component.grouped).toBe(true);
  });

  it('sets disabled property', () => {
    const component = new EonLookup();
    component.disabled = true;
    expect(component.disabled).toBe(true);
  });

  it('sets readOnly property', () => {
    const component = new EonLookup();
    component.readOnly = true;
    expect(component.readOnly).toBe(true);
  });

  it('sets required property', () => {
    const component = new EonLookup();
    component.required = true;
    expect(component.required).toBe(true);
  });

  it('sets invalid property', () => {
    const component = new EonLookup();
    component.invalid = true;
    expect(component.invalid).toBe(true);
  });

  it('sets opened property', () => {
    const component = new EonLookup();
    component.opened = true;
    expect(component.opened).toBe(true);
  });

  it('sets openOnFieldClick property', () => {
    const component = new EonLookup();
    component.openOnFieldClick = true;
    expect(component.openOnFieldClick).toBe(true);
  });

  it('sets searchEnabled property', () => {
    const component = new EonLookup();
    component.searchEnabled = true;
    expect(component.searchEnabled).toBe(true);
  });

  it('sets searchPlaceholder property', () => {
    const component = new EonLookup();
    component.searchPlaceholder = 'test-value';
    expect(component.searchPlaceholder).toBe('test-value');
  });

  it('sets showClearButton property', () => {
    const component = new EonLookup();
    component.showClearButton = true;
    expect(component.showClearButton).toBe(true);
  });

  it('sets showCancelButton property', () => {
    const component = new EonLookup();
    component.showCancelButton = true;
    expect(component.showCancelButton).toBe(true);
  });

  it('sets showDropDownButton property', () => {
    const component = new EonLookup();
    component.showDropDownButton = true;
    expect(component.showDropDownButton).toBe(true);
  });

  it('sets minSearchLength property', () => {
    const component = new EonLookup();
    component.minSearchLength = 999;
    expect(component.minSearchLength).toBe(999);
  });

  it('sets showDataBeforeSearch property', () => {
    const component = new EonLookup();
    component.showDataBeforeSearch = true;
    expect(component.showDataBeforeSearch).toBe(true);
  });

  it('sets searchExpr property', () => {
    const component = new EonLookup();
    component.searchExpr = 'test-value';
    expect(component.searchExpr).toBe('test-value');
  });

});
