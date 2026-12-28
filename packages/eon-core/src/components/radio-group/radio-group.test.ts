import { describe, expect, it } from 'vitest';
import { EonRadioGroup } from './radio-group';

describe('EonRadioGroup', () => {
  it('has default values', () => {
    const component = new EonRadioGroup();
    expect(component.label).toBe('');
    expect(component.items).toBe('');
    expect(component.value).toBe('');
    expect(component.disabled).toBe(false);
    expect(component.readOnly).toBe(false);
    expect(component.required).toBe(false);
    expect(component.invalid).toBe(false);
    expect(component.helpText).toBe('');
    expect(component.errorText).toBe('');
    expect(component.name).toBe('');
    expect(component.ariaLabel).toBe('');
    expect(component.ariaDescription).toBe('');
    expect(component.showDescriptions).toBe(true);
  });

  it('sets label property', () => {
    const component = new EonRadioGroup();
    component.label = 'test-value';
    expect(component.label).toBe('test-value');
  });

  it('sets items property', () => {
    const component = new EonRadioGroup();
    component.items = 'test-value';
    expect(component.items).toBe('test-value');
  });

  it('sets value property', () => {
    const component = new EonRadioGroup();
    component.value = 'test-value';
    expect(component.value).toBe('test-value');
  });

  it('sets disabled property', () => {
    const component = new EonRadioGroup();
    component.disabled = true;
    expect(component.disabled).toBe(true);
  });

  it('sets readOnly property', () => {
    const component = new EonRadioGroup();
    component.readOnly = true;
    expect(component.readOnly).toBe(true);
  });

  it('sets required property', () => {
    const component = new EonRadioGroup();
    component.required = true;
    expect(component.required).toBe(true);
  });

  it('sets invalid property', () => {
    const component = new EonRadioGroup();
    component.invalid = true;
    expect(component.invalid).toBe(true);
  });

  it('sets helpText property', () => {
    const component = new EonRadioGroup();
    component.helpText = 'test-value';
    expect(component.helpText).toBe('test-value');
  });

  it('sets errorText property', () => {
    const component = new EonRadioGroup();
    component.errorText = 'test-value';
    expect(component.errorText).toBe('test-value');
  });

  it('sets name property', () => {
    const component = new EonRadioGroup();
    component.name = 'test-value';
    expect(component.name).toBe('test-value');
  });

  it('sets ariaLabel property', () => {
    const component = new EonRadioGroup();
    component.ariaLabel = 'test-value';
    expect(component.ariaLabel).toBe('test-value');
  });

  it('sets ariaDescription property', () => {
    const component = new EonRadioGroup();
    component.ariaDescription = 'test-value';
    expect(component.ariaDescription).toBe('test-value');
  });

  it('sets showDescriptions property', () => {
    const component = new EonRadioGroup();
    component.showDescriptions = true;
    expect(component.showDescriptions).toBe(true);
  });

});
