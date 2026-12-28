import { describe, expect, it } from 'vitest';
import { EonButtonGroup } from './button-group';

describe('EonButtonGroup', () => {
  it('has default values', () => {
    const component = new EonButtonGroup();
    expect(component.label).toBe('');
    expect(component.items).toBe('');
    expect(component.value).toBe('');
    expect(component.disabled).toBe(false);
    expect(component.readOnly).toBe(false);
    expect(component.required).toBe(false);
    expect(component.invalid).toBe(false);
    expect(component.helpText).toBe('');
    expect(component.errorText).toBe('');
    expect(component.ariaLabel).toBe('');
    expect(component.ariaDescription).toBe('');
    expect(component.showSelectionIndicator).toBe(true);
  });

  it('sets label property', () => {
    const component = new EonButtonGroup();
    component.label = 'test-value';
    expect(component.label).toBe('test-value');
  });

  it('sets items property', () => {
    const component = new EonButtonGroup();
    component.items = 'test-value';
    expect(component.items).toBe('test-value');
  });

  it('sets value property', () => {
    const component = new EonButtonGroup();
    component.value = 'test-value';
    expect(component.value).toBe('test-value');
  });

  it('sets disabled property', () => {
    const component = new EonButtonGroup();
    component.disabled = true;
    expect(component.disabled).toBe(true);
  });

  it('sets readOnly property', () => {
    const component = new EonButtonGroup();
    component.readOnly = true;
    expect(component.readOnly).toBe(true);
  });

  it('sets required property', () => {
    const component = new EonButtonGroup();
    component.required = true;
    expect(component.required).toBe(true);
  });

  it('sets invalid property', () => {
    const component = new EonButtonGroup();
    component.invalid = true;
    expect(component.invalid).toBe(true);
  });

  it('sets helpText property', () => {
    const component = new EonButtonGroup();
    component.helpText = 'test-value';
    expect(component.helpText).toBe('test-value');
  });

  it('sets errorText property', () => {
    const component = new EonButtonGroup();
    component.errorText = 'test-value';
    expect(component.errorText).toBe('test-value');
  });

  it('sets ariaLabel property', () => {
    const component = new EonButtonGroup();
    component.ariaLabel = 'test-value';
    expect(component.ariaLabel).toBe('test-value');
  });

  it('sets ariaDescription property', () => {
    const component = new EonButtonGroup();
    component.ariaDescription = 'test-value';
    expect(component.ariaDescription).toBe('test-value');
  });

  it('sets showSelectionIndicator property', () => {
    const component = new EonButtonGroup();
    component.showSelectionIndicator = true;
    expect(component.showSelectionIndicator).toBe(true);
  });

});
