import { describe, expect, it } from 'vitest';
import { EonDateBox } from './date-box';

describe('EonDateBox', () => {
  it('has default values', () => {
    const component = new EonDateBox();
    expect(component.name).toBe('');
    expect(component.label).toBe('');
    expect(component.value).toBe('');
    expect(component.min).toBe('');
    expect(component.max).toBe('');
    expect(component.placeholder).toBe('');
    expect(component.disabled).toBe(false);
    expect(component.readOnly).toBe(false);
    expect(component.required).toBe(false);
    expect(component.invalid).toBe(false);
    expect(component.helpText).toBe('');
    expect(component.errorText).toBe('');
    expect(component.showClearButton).toBe(false);
    expect(component.showDropDownButton).toBe(true);
    expect(component.showTodayButton).toBe(false);
    expect(component.openOnFieldClick).toBe(false);
    expect(component.clearButtonText).toBe('Clear');
    expect(component.openButtonText).toBe('Open');
    expect(component.todayButtonText).toBe('Today');
    expect(component.nowButtonText).toBe('Now');
    expect(component.applyButtonText).toBe('Apply');
    expect(component.cancelButtonText).toBe('Cancel');
  });

  it('sets name property', () => {
    const component = new EonDateBox();
    component.name = 'test-value';
    expect(component.name).toBe('test-value');
  });

  it('sets label property', () => {
    const component = new EonDateBox();
    component.label = 'test-value';
    expect(component.label).toBe('test-value');
  });

  it('sets value property', () => {
    const component = new EonDateBox();
    component.value = 'test-value';
    expect(component.value).toBe('test-value');
  });

  it('sets min property', () => {
    const component = new EonDateBox();
    component.min = 'test-value';
    expect(component.min).toBe('test-value');
  });

  it('sets max property', () => {
    const component = new EonDateBox();
    component.max = 'test-value';
    expect(component.max).toBe('test-value');
  });

  it('sets placeholder property', () => {
    const component = new EonDateBox();
    component.placeholder = 'test-value';
    expect(component.placeholder).toBe('test-value');
  });

  it('sets disabled property', () => {
    const component = new EonDateBox();
    component.disabled = true;
    expect(component.disabled).toBe(true);
  });

  it('sets readOnly property', () => {
    const component = new EonDateBox();
    component.readOnly = true;
    expect(component.readOnly).toBe(true);
  });

  it('sets required property', () => {
    const component = new EonDateBox();
    component.required = true;
    expect(component.required).toBe(true);
  });

  it('sets invalid property', () => {
    const component = new EonDateBox();
    component.invalid = true;
    expect(component.invalid).toBe(true);
  });

  it('sets helpText property', () => {
    const component = new EonDateBox();
    component.helpText = 'test-value';
    expect(component.helpText).toBe('test-value');
  });

  it('sets errorText property', () => {
    const component = new EonDateBox();
    component.errorText = 'test-value';
    expect(component.errorText).toBe('test-value');
  });

  it('sets showClearButton property', () => {
    const component = new EonDateBox();
    component.showClearButton = true;
    expect(component.showClearButton).toBe(true);
  });

  it('sets showDropDownButton property', () => {
    const component = new EonDateBox();
    component.showDropDownButton = true;
    expect(component.showDropDownButton).toBe(true);
  });

  it('sets showTodayButton property', () => {
    const component = new EonDateBox();
    component.showTodayButton = true;
    expect(component.showTodayButton).toBe(true);
  });

  it('sets openOnFieldClick property', () => {
    const component = new EonDateBox();
    component.openOnFieldClick = true;
    expect(component.openOnFieldClick).toBe(true);
  });

  it('sets clearButtonText property', () => {
    const component = new EonDateBox();
    component.clearButtonText = 'test-value';
    expect(component.clearButtonText).toBe('test-value');
  });

  it('sets openButtonText property', () => {
    const component = new EonDateBox();
    component.openButtonText = 'test-value';
    expect(component.openButtonText).toBe('test-value');
  });

  it('sets todayButtonText property', () => {
    const component = new EonDateBox();
    component.todayButtonText = 'test-value';
    expect(component.todayButtonText).toBe('test-value');
  });

  it('sets nowButtonText property', () => {
    const component = new EonDateBox();
    component.nowButtonText = 'test-value';
    expect(component.nowButtonText).toBe('test-value');
  });

  it('sets applyButtonText property', () => {
    const component = new EonDateBox();
    component.applyButtonText = 'test-value';
    expect(component.applyButtonText).toBe('test-value');
  });

  it('sets cancelButtonText property', () => {
    const component = new EonDateBox();
    component.cancelButtonText = 'test-value';
    expect(component.cancelButtonText).toBe('test-value');
  });

});
