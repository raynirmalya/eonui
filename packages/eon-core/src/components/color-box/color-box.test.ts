import { describe, expect, it } from 'vitest';
import { EonColorBox } from './color-box';

describe('EonColorBox', () => {
  it('has default values', () => {
    const component = new EonColorBox();
    expect(component.name).toBe('');
    expect(component.label).toBe('');
    expect(component.value).toBe('#f05b41');
    expect(component.disabled).toBe(false);
    expect(component.readOnly).toBe(false);
    expect(component.required).toBe(false);
    expect(component.invalid).toBe(false);
    expect(component.helpText).toBe('');
    expect(component.errorText).toBe('');
    expect(component.editAlphaChannel).toBe(false);
    expect(component.showApplyButton).toBe(true);
    expect(component.applyButtonText).toBe('Apply');
    expect(component.cancelButtonText).toBe('Cancel');
    expect(component.presets).toBe('');
  });

  it('sets name property', () => {
    const component = new EonColorBox();
    component.name = 'test-value';
    expect(component.name).toBe('test-value');
  });

  it('sets label property', () => {
    const component = new EonColorBox();
    component.label = 'test-value';
    expect(component.label).toBe('test-value');
  });

  it('sets value property', () => {
    const component = new EonColorBox();
    component.value = 'test-value';
    expect(component.value).toBe('test-value');
  });

  it('sets disabled property', () => {
    const component = new EonColorBox();
    component.disabled = true;
    expect(component.disabled).toBe(true);
  });

  it('sets readOnly property', () => {
    const component = new EonColorBox();
    component.readOnly = true;
    expect(component.readOnly).toBe(true);
  });

  it('sets required property', () => {
    const component = new EonColorBox();
    component.required = true;
    expect(component.required).toBe(true);
  });

  it('sets invalid property', () => {
    const component = new EonColorBox();
    component.invalid = true;
    expect(component.invalid).toBe(true);
  });

  it('sets helpText property', () => {
    const component = new EonColorBox();
    component.helpText = 'test-value';
    expect(component.helpText).toBe('test-value');
  });

  it('sets errorText property', () => {
    const component = new EonColorBox();
    component.errorText = 'test-value';
    expect(component.errorText).toBe('test-value');
  });

  it('sets editAlphaChannel property', () => {
    const component = new EonColorBox();
    component.editAlphaChannel = true;
    expect(component.editAlphaChannel).toBe(true);
  });

  it('sets showApplyButton property', () => {
    const component = new EonColorBox();
    component.showApplyButton = true;
    expect(component.showApplyButton).toBe(true);
  });

  it('sets applyButtonText property', () => {
    const component = new EonColorBox();
    component.applyButtonText = 'test-value';
    expect(component.applyButtonText).toBe('test-value');
  });

  it('sets cancelButtonText property', () => {
    const component = new EonColorBox();
    component.cancelButtonText = 'test-value';
    expect(component.cancelButtonText).toBe('test-value');
  });

  it('sets presets property', () => {
    const component = new EonColorBox();
    component.presets = 'test-value';
    expect(component.presets).toBe('test-value');
  });

});
