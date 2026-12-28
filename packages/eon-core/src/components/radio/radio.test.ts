import { describe, expect, it } from 'vitest';
import { EonRadio } from './radio';

describe('EonRadio', () => {
  it('has default values', () => {
    const component = new EonRadio();
    expect(component.label).toBe('');
    expect(component.checked).toBe(false);
    expect(component.name).toBe('');
    expect(component.value).toBe('');
    expect(component.disabled).toBe(false);
    expect(component.readOnly).toBe(false);
    expect(component.required).toBe(false);
    expect(component.invalid).toBe(false);
    expect(component.helpText).toBe('');
    expect(component.errorText).toBe('');
  });

  it('sets label property', () => {
    const component = new EonRadio();
    component.label = 'test-value';
    expect(component.label).toBe('test-value');
  });

  it('sets checked property', () => {
    const component = new EonRadio();
    component.checked = true;
    expect(component.checked).toBe(true);
  });

  it('sets name property', () => {
    const component = new EonRadio();
    component.name = 'test-value';
    expect(component.name).toBe('test-value');
  });

  it('sets value property', () => {
    const component = new EonRadio();
    component.value = 'test-value';
    expect(component.value).toBe('test-value');
  });

  it('sets disabled property', () => {
    const component = new EonRadio();
    component.disabled = true;
    expect(component.disabled).toBe(true);
  });

  it('sets readOnly property', () => {
    const component = new EonRadio();
    component.readOnly = true;
    expect(component.readOnly).toBe(true);
  });

  it('sets required property', () => {
    const component = new EonRadio();
    component.required = true;
    expect(component.required).toBe(true);
  });

  it('sets invalid property', () => {
    const component = new EonRadio();
    component.invalid = true;
    expect(component.invalid).toBe(true);
  });

  it('sets helpText property', () => {
    const component = new EonRadio();
    component.helpText = 'test-value';
    expect(component.helpText).toBe('test-value');
  });

  it('sets errorText property', () => {
    const component = new EonRadio();
    component.errorText = 'test-value';
    expect(component.errorText).toBe('test-value');
  });

});
