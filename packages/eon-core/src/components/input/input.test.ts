import { describe, expect, it } from 'vitest';
import { EonInput } from './input';

describe('EonInput', () => {
  it('has default values', () => {
    const component = new EonInput();
    expect(component.label).toBe('');
    expect(component.value).toBe('');
    expect(component.placeholder).toBe('');
    expect(component.name).toBe('');
    expect(component.helpText).toBe('');
    expect(component.errorText).toBe('');
    expect(component.disabled).toBe(false);
    expect(component.readOnly).toBe(false);
    expect(component.required).toBe(false);
    expect(component.invalid).toBe(false);
    expect(component.showClearButton).toBe(false);
    expect(component.showRevealButton).toBe(false);
    expect(component.autocomplete).toBe('');
    expect(component.showCount).toBe(false);
  });

  it('sets label property', () => {
    const component = new EonInput();
    component.label = 'test-value';
    expect(component.label).toBe('test-value');
  });

  it('sets value property', () => {
    const component = new EonInput();
    component.value = 'test-value';
    expect(component.value).toBe('test-value');
  });

  it('sets placeholder property', () => {
    const component = new EonInput();
    component.placeholder = 'test-value';
    expect(component.placeholder).toBe('test-value');
  });

  it('sets name property', () => {
    const component = new EonInput();
    component.name = 'test-value';
    expect(component.name).toBe('test-value');
  });

  it('sets helpText property', () => {
    const component = new EonInput();
    component.helpText = 'test-value';
    expect(component.helpText).toBe('test-value');
  });

  it('sets errorText property', () => {
    const component = new EonInput();
    component.errorText = 'test-value';
    expect(component.errorText).toBe('test-value');
  });

  it('sets disabled property', () => {
    const component = new EonInput();
    component.disabled = true;
    expect(component.disabled).toBe(true);
  });

  it('sets readOnly property', () => {
    const component = new EonInput();
    component.readOnly = true;
    expect(component.readOnly).toBe(true);
  });

  it('sets required property', () => {
    const component = new EonInput();
    component.required = true;
    expect(component.required).toBe(true);
  });

  it('sets invalid property', () => {
    const component = new EonInput();
    component.invalid = true;
    expect(component.invalid).toBe(true);
  });

  it('sets showClearButton property', () => {
    const component = new EonInput();
    component.showClearButton = true;
    expect(component.showClearButton).toBe(true);
  });

  it('sets showRevealButton property', () => {
    const component = new EonInput();
    component.showRevealButton = true;
    expect(component.showRevealButton).toBe(true);
  });

  it('sets autocomplete property', () => {
    const component = new EonInput();
    component.autocomplete = 'test-value';
    expect(component.autocomplete).toBe('test-value');
  });

  it('sets showCount property', () => {
    const component = new EonInput();
    component.showCount = true;
    expect(component.showCount).toBe(true);
  });

});
