import { describe, expect, it } from 'vitest';
import { EonSwitch } from './switch';

describe('EonSwitch', () => {
  it('has default values', () => {
    const component = new EonSwitch();
    expect(component.name).toBe('');
    expect(component.value).toBe('on');
    expect(component.label).toBe('');
    expect(component.checked).toBe(false);
    expect(component.disabled).toBe(false);
    expect(component.readOnly).toBe(false);
    expect(component.required).toBe(false);
    expect(component.invalid).toBe(false);
    expect(component.helpText).toBe('');
    expect(component.errorText).toBe('');
    expect(component.enabledText).toBe('On');
    expect(component.disabledText).toBe('Off');
    expect(component.showText).toBe(false);
  });

  it('sets name property', () => {
    const component = new EonSwitch();
    component.name = 'test-value';
    expect(component.name).toBe('test-value');
  });

  it('sets value property', () => {
    const component = new EonSwitch();
    component.value = 'test-value';
    expect(component.value).toBe('test-value');
  });

  it('sets label property', () => {
    const component = new EonSwitch();
    component.label = 'test-value';
    expect(component.label).toBe('test-value');
  });

  it('sets checked property', () => {
    const component = new EonSwitch();
    component.checked = true;
    expect(component.checked).toBe(true);
  });

  it('sets disabled property', () => {
    const component = new EonSwitch();
    component.disabled = true;
    expect(component.disabled).toBe(true);
  });

  it('sets readOnly property', () => {
    const component = new EonSwitch();
    component.readOnly = true;
    expect(component.readOnly).toBe(true);
  });

  it('sets required property', () => {
    const component = new EonSwitch();
    component.required = true;
    expect(component.required).toBe(true);
  });

  it('sets invalid property', () => {
    const component = new EonSwitch();
    component.invalid = true;
    expect(component.invalid).toBe(true);
  });

  it('sets helpText property', () => {
    const component = new EonSwitch();
    component.helpText = 'test-value';
    expect(component.helpText).toBe('test-value');
  });

  it('sets errorText property', () => {
    const component = new EonSwitch();
    component.errorText = 'test-value';
    expect(component.errorText).toBe('test-value');
  });

  it('sets enabledText property', () => {
    const component = new EonSwitch();
    component.enabledText = 'test-value';
    expect(component.enabledText).toBe('test-value');
  });

  it('sets disabledText property', () => {
    const component = new EonSwitch();
    component.disabledText = 'test-value';
    expect(component.disabledText).toBe('test-value');
  });

  it('sets showText property', () => {
    const component = new EonSwitch();
    component.showText = true;
    expect(component.showText).toBe(true);
  });

});
