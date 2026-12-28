import { describe, expect, it } from 'vitest';
import { EonDateRangeBox } from './date-range-box';

describe('EonDateRangeBox', () => {
  it('has default values', () => {
    const component = new EonDateRangeBox();
    expect(component.name).toBe('');
    expect(component.label).toBe('');
    expect(component.start).toBe('');
    expect(component.end).toBe('');
    expect(component.min).toBe('');
    expect(component.max).toBe('');
    expect(component.disabled).toBe(false);
    expect(component.readOnly).toBe(false);
    expect(component.required).toBe(false);
    expect(component.invalid).toBe(false);
    expect(component.helpText).toBe('');
    expect(component.errorText).toBe('');
    expect(component.showClearButton).toBe(false);
    expect(component.showSummary).toBe(true);
    expect(component.showPickerButtons).toBe(false);
    expect(component.openOnFieldClick).toBe(false);
    expect(component.startLabel).toBe('Start date');
    expect(component.endLabel).toBe('End date');
    expect(component.startPlaceholder).toBe('');
    expect(component.endPlaceholder).toBe('');
    expect(component.clearButtonText).toBe('Clear');
    expect(component.openButtonText).toBe('Open');
    expect(component.applyButtonText).toBe('Apply');
    expect(component.cancelButtonText).toBe('Cancel');
  });

  it('sets name property', () => {
    const component = new EonDateRangeBox();
    component.name = 'test-value';
    expect(component.name).toBe('test-value');
  });

  it('sets label property', () => {
    const component = new EonDateRangeBox();
    component.label = 'test-value';
    expect(component.label).toBe('test-value');
  });

  it('sets start property', () => {
    const component = new EonDateRangeBox();
    component.start = 'test-value';
    expect(component.start).toBe('test-value');
  });

  it('sets end property', () => {
    const component = new EonDateRangeBox();
    component.end = 'test-value';
    expect(component.end).toBe('test-value');
  });

  it('sets min property', () => {
    const component = new EonDateRangeBox();
    component.min = 'test-value';
    expect(component.min).toBe('test-value');
  });

  it('sets max property', () => {
    const component = new EonDateRangeBox();
    component.max = 'test-value';
    expect(component.max).toBe('test-value');
  });

  it('sets disabled property', () => {
    const component = new EonDateRangeBox();
    component.disabled = true;
    expect(component.disabled).toBe(true);
  });

  it('sets readOnly property', () => {
    const component = new EonDateRangeBox();
    component.readOnly = true;
    expect(component.readOnly).toBe(true);
  });

  it('sets required property', () => {
    const component = new EonDateRangeBox();
    component.required = true;
    expect(component.required).toBe(true);
  });

  it('sets invalid property', () => {
    const component = new EonDateRangeBox();
    component.invalid = true;
    expect(component.invalid).toBe(true);
  });

  it('sets helpText property', () => {
    const component = new EonDateRangeBox();
    component.helpText = 'test-value';
    expect(component.helpText).toBe('test-value');
  });

  it('sets errorText property', () => {
    const component = new EonDateRangeBox();
    component.errorText = 'test-value';
    expect(component.errorText).toBe('test-value');
  });

  it('sets showClearButton property', () => {
    const component = new EonDateRangeBox();
    component.showClearButton = true;
    expect(component.showClearButton).toBe(true);
  });

  it('sets showSummary property', () => {
    const component = new EonDateRangeBox();
    component.showSummary = true;
    expect(component.showSummary).toBe(true);
  });

  it('sets showPickerButtons property', () => {
    const component = new EonDateRangeBox();
    component.showPickerButtons = true;
    expect(component.showPickerButtons).toBe(true);
  });

  it('sets openOnFieldClick property', () => {
    const component = new EonDateRangeBox();
    component.openOnFieldClick = true;
    expect(component.openOnFieldClick).toBe(true);
  });

  it('sets startLabel property', () => {
    const component = new EonDateRangeBox();
    component.startLabel = 'test-value';
    expect(component.startLabel).toBe('test-value');
  });

  it('sets endLabel property', () => {
    const component = new EonDateRangeBox();
    component.endLabel = 'test-value';
    expect(component.endLabel).toBe('test-value');
  });

  it('sets startPlaceholder property', () => {
    const component = new EonDateRangeBox();
    component.startPlaceholder = 'test-value';
    expect(component.startPlaceholder).toBe('test-value');
  });

  it('sets endPlaceholder property', () => {
    const component = new EonDateRangeBox();
    component.endPlaceholder = 'test-value';
    expect(component.endPlaceholder).toBe('test-value');
  });

  it('sets clearButtonText property', () => {
    const component = new EonDateRangeBox();
    component.clearButtonText = 'test-value';
    expect(component.clearButtonText).toBe('test-value');
  });

  it('sets openButtonText property', () => {
    const component = new EonDateRangeBox();
    component.openButtonText = 'test-value';
    expect(component.openButtonText).toBe('test-value');
  });

  it('sets applyButtonText property', () => {
    const component = new EonDateRangeBox();
    component.applyButtonText = 'test-value';
    expect(component.applyButtonText).toBe('test-value');
  });

  it('sets cancelButtonText property', () => {
    const component = new EonDateRangeBox();
    component.cancelButtonText = 'test-value';
    expect(component.cancelButtonText).toBe('test-value');
  });

});
