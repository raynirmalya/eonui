import { describe, expect, it } from 'vitest';
import { EonTagBox } from './tag-box';

describe('EonTagBox', () => {
  it('has default values', () => {
    const component = new EonTagBox();
    expect(component.name).toBe('');
    expect(component.label).toBe('');
    expect(component.items).toBe('');
    expect(component.value).toBe('');
    expect(component.placeholder).toBe('Select...');
    expect(component.noDataText).toBe('No matching items');
    expect(component.helpText).toBe('');
    expect(component.errorText).toBe('');
    expect(component.grouped).toBe(false);
    expect(component.searchEnabled).toBe(false);
    expect(component.showClearButton).toBe(false);
    expect(component.showDropDownButton).toBe(true);
    expect(component.disabled).toBe(false);
    expect(component.readOnly).toBe(false);
    expect(component.required).toBe(false);
    expect(component.invalid).toBe(false);
    expect(component.opened).toBe(false);
    expect(component.openOnFieldClick).toBe(true);
    expect(component.showSelectionControls).toBe(true);
    expect(component.showMultiTagOnly).toBe(false);
    expect(component.hideSelectedItems).toBe(false);
    expect(component.maxDisplayedTags).toBe(999);
    expect(component.acceptCustomValue).toBe(false);
    expect(component.selectAllText).toBe('Select all');
    expect(component.minSearchLength).toBe(0);
    expect(component.showDataBeforeSearch).toBe(true);
    expect(component.searchExpr).toBe('');
    expect(component.searchPlaceholder).toBe('Search');
  });

  it('sets name property', () => {
    const component = new EonTagBox();
    component.name = 'test-value';
    expect(component.name).toBe('test-value');
  });

  it('sets label property', () => {
    const component = new EonTagBox();
    component.label = 'test-value';
    expect(component.label).toBe('test-value');
  });

  it('sets items property', () => {
    const component = new EonTagBox();
    component.items = 'test-value';
    expect(component.items).toBe('test-value');
  });

  it('sets value property', () => {
    const component = new EonTagBox();
    component.value = 'test-value';
    expect(component.value).toBe('test-value');
  });

  it('sets placeholder property', () => {
    const component = new EonTagBox();
    component.placeholder = 'test-value';
    expect(component.placeholder).toBe('test-value');
  });

  it('sets noDataText property', () => {
    const component = new EonTagBox();
    component.noDataText = 'test-value';
    expect(component.noDataText).toBe('test-value');
  });

  it('sets helpText property', () => {
    const component = new EonTagBox();
    component.helpText = 'test-value';
    expect(component.helpText).toBe('test-value');
  });

  it('sets errorText property', () => {
    const component = new EonTagBox();
    component.errorText = 'test-value';
    expect(component.errorText).toBe('test-value');
  });

  it('sets grouped property', () => {
    const component = new EonTagBox();
    component.grouped = true;
    expect(component.grouped).toBe(true);
  });

  it('sets searchEnabled property', () => {
    const component = new EonTagBox();
    component.searchEnabled = true;
    expect(component.searchEnabled).toBe(true);
  });

  it('sets showClearButton property', () => {
    const component = new EonTagBox();
    component.showClearButton = true;
    expect(component.showClearButton).toBe(true);
  });

  it('sets showDropDownButton property', () => {
    const component = new EonTagBox();
    component.showDropDownButton = true;
    expect(component.showDropDownButton).toBe(true);
  });

  it('sets disabled property', () => {
    const component = new EonTagBox();
    component.disabled = true;
    expect(component.disabled).toBe(true);
  });

  it('sets readOnly property', () => {
    const component = new EonTagBox();
    component.readOnly = true;
    expect(component.readOnly).toBe(true);
  });

  it('sets required property', () => {
    const component = new EonTagBox();
    component.required = true;
    expect(component.required).toBe(true);
  });

  it('sets invalid property', () => {
    const component = new EonTagBox();
    component.invalid = true;
    expect(component.invalid).toBe(true);
  });

  it('sets opened property', () => {
    const component = new EonTagBox();
    component.opened = true;
    expect(component.opened).toBe(true);
  });

  it('sets openOnFieldClick property', () => {
    const component = new EonTagBox();
    component.openOnFieldClick = true;
    expect(component.openOnFieldClick).toBe(true);
  });

  it('sets showSelectionControls property', () => {
    const component = new EonTagBox();
    component.showSelectionControls = true;
    expect(component.showSelectionControls).toBe(true);
  });

  it('sets showMultiTagOnly property', () => {
    const component = new EonTagBox();
    component.showMultiTagOnly = true;
    expect(component.showMultiTagOnly).toBe(true);
  });

  it('sets hideSelectedItems property', () => {
    const component = new EonTagBox();
    component.hideSelectedItems = true;
    expect(component.hideSelectedItems).toBe(true);
  });

  it('sets maxDisplayedTags property', () => {
    const component = new EonTagBox();
    component.maxDisplayedTags = 999;
    expect(component.maxDisplayedTags).toBe(999);
  });

  it('sets acceptCustomValue property', () => {
    const component = new EonTagBox();
    component.acceptCustomValue = true;
    expect(component.acceptCustomValue).toBe(true);
  });

  it('sets selectAllText property', () => {
    const component = new EonTagBox();
    component.selectAllText = 'test-value';
    expect(component.selectAllText).toBe('test-value');
  });

  it('sets minSearchLength property', () => {
    const component = new EonTagBox();
    component.minSearchLength = 999;
    expect(component.minSearchLength).toBe(999);
  });

  it('sets showDataBeforeSearch property', () => {
    const component = new EonTagBox();
    component.showDataBeforeSearch = true;
    expect(component.showDataBeforeSearch).toBe(true);
  });

  it('sets searchExpr property', () => {
    const component = new EonTagBox();
    component.searchExpr = 'test-value';
    expect(component.searchExpr).toBe('test-value');
  });

  it('sets searchPlaceholder property', () => {
    const component = new EonTagBox();
    component.searchPlaceholder = 'test-value';
    expect(component.searchPlaceholder).toBe('test-value');
  });

});
