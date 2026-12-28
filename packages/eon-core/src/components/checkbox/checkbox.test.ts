import { describe, expect, it } from 'vitest';
import { EonCheckbox } from './checkbox';

describe('EonCheckbox', () => {
  it('has default values', () => {
    const component = new EonCheckbox();
    expect(component.value).toBe('on');
    expect(component.label).toBe('');
    expect(component.checked).toBe(false);
    expect(component.name).toBe('');
    expect(component.disabled).toBe(false);
    expect(component.readOnly).toBe(false);
    expect(component.required).toBe(false);
    expect(component.invalid).toBe(false);
    expect(component.helpText).toBe('');
    expect(component.errorText).toBe('');
    expect(component.indeterminate).toBe(false);
    expect(component.threeState).toBe(false);
  });

  it('sets value property', () => {
    const component = new EonCheckbox();
    component.value = 'test-value';
    expect(component.value).toBe('test-value');
  });

  it('sets label property', () => {
    const component = new EonCheckbox();
    component.label = 'test-value';
    expect(component.label).toBe('test-value');
  });

  it('sets checked property', () => {
    const component = new EonCheckbox();
    component.checked = true;
    expect(component.checked).toBe(true);
  });

  it('sets name property', () => {
    const component = new EonCheckbox();
    component.name = 'test-value';
    expect(component.name).toBe('test-value');
  });

  it('sets disabled property', () => {
    const component = new EonCheckbox();
    component.disabled = true;
    expect(component.disabled).toBe(true);
  });

  it('sets readOnly property', () => {
    const component = new EonCheckbox();
    component.readOnly = true;
    expect(component.readOnly).toBe(true);
  });

  it('sets required property', () => {
    const component = new EonCheckbox();
    component.required = true;
    expect(component.required).toBe(true);
  });

  it('sets invalid property', () => {
    const component = new EonCheckbox();
    component.invalid = true;
    expect(component.invalid).toBe(true);
  });

  it('sets helpText property', () => {
    const component = new EonCheckbox();
    component.helpText = 'test-value';
    expect(component.helpText).toBe('test-value');
  });

  it('sets errorText property', () => {
    const component = new EonCheckbox();
    component.errorText = 'test-value';
    expect(component.errorText).toBe('test-value');
  });

  it('sets indeterminate property', () => {
    const component = new EonCheckbox();
    component.indeterminate = true;
    expect(component.indeterminate).toBe(true);
  });

  it('sets threeState property', () => {
    const component = new EonCheckbox();
    component.threeState = true;
    expect(component.threeState).toBe(true);
  });

});
