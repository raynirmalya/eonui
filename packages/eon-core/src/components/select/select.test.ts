import { describe, expect, it } from 'vitest';
import { EonSelect } from './select';

describe('EonSelect', () => {
  it('has default values', () => {
    const component = new EonSelect();
    expect(component.name).toBe('');
    expect(component.placeholder).toBe('');
    expect(component.label).toBe('');
    expect(component.value).toBe('');
    expect(component.options).toBe('');
    expect(component.helpText).toBe('');
    expect(component.errorText).toBe('');
    expect(component.disabled).toBe(false);
    expect(component.required).toBe(false);
    expect(component.invalid).toBe(false);
  });

  it('sets name property', () => {
    const component = new EonSelect();
    component.name = 'test-value';
    expect(component.name).toBe('test-value');
  });

  it('sets placeholder property', () => {
    const component = new EonSelect();
    component.placeholder = 'test-value';
    expect(component.placeholder).toBe('test-value');
  });

  it('sets label property', () => {
    const component = new EonSelect();
    component.label = 'test-value';
    expect(component.label).toBe('test-value');
  });

  it('sets value property', () => {
    const component = new EonSelect();
    component.value = 'test-value';
    expect(component.value).toBe('test-value');
  });

  it('sets options property', () => {
    const component = new EonSelect();
    component.options = 'test-value';
    expect(component.options).toBe('test-value');
  });

  it('sets helpText property', () => {
    const component = new EonSelect();
    component.helpText = 'test-value';
    expect(component.helpText).toBe('test-value');
  });

  it('sets errorText property', () => {
    const component = new EonSelect();
    component.errorText = 'test-value';
    expect(component.errorText).toBe('test-value');
  });

  it('sets disabled property', () => {
    const component = new EonSelect();
    component.disabled = true;
    expect(component.disabled).toBe(true);
  });

  it('sets required property', () => {
    const component = new EonSelect();
    component.required = true;
    expect(component.required).toBe(true);
  });

  it('sets invalid property', () => {
    const component = new EonSelect();
    component.invalid = true;
    expect(component.invalid).toBe(true);
  });

});
