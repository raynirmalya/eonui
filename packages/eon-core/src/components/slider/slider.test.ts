import { describe, expect, it } from 'vitest';
import { EonSlider } from './slider';

describe('EonSlider', () => {
  it('has default values', () => {
    const component = new EonSlider();
    expect(component.name).toBe('');
    expect(component.label).toBe('');
    expect(component.value).toBe(50);
    expect(component.min).toBe(0);
    expect(component.max).toBe(100);
    expect(component.step).toBe(1);
    expect(component.disabled).toBe(false);
    expect(component.readOnly).toBe(false);
    expect(component.required).toBe(false);
    expect(component.invalid).toBe(false);
    expect(component.helpText).toBe('');
    expect(component.errorText).toBe('');
    expect(component.showLabels).toBe(false);
    expect(component.showTooltip).toBe(false);
    expect(component.showRangeFill).toBe(true);
    expect(component.showTicks).toBe(false);
    expect(component.showTickLabels).toBe(false);
    expect(component.tickInterval).toBe(0);
    expect(component.valuePrefix).toBe('');
    expect(component.valueSuffix).toBe('');
    expect(component.locale).toBe('en-US');
    expect(component.currency).toBe('USD');
    expect(component.unit).toBe('');
    expect(component.fractionDigits).toBe(-1);
  });

  it('sets name property', () => {
    const component = new EonSlider();
    component.name = 'test-value';
    expect(component.name).toBe('test-value');
  });

  it('sets label property', () => {
    const component = new EonSlider();
    component.label = 'test-value';
    expect(component.label).toBe('test-value');
  });

  it('sets value property', () => {
    const component = new EonSlider();
    component.value = 999;
    expect(component.value).toBe(999);
  });

  it('sets min property', () => {
    const component = new EonSlider();
    component.min = 999;
    expect(component.min).toBe(999);
  });

  it('sets max property', () => {
    const component = new EonSlider();
    component.max = 999;
    expect(component.max).toBe(999);
  });

  it('sets step property', () => {
    const component = new EonSlider();
    component.step = 999;
    expect(component.step).toBe(999);
  });

  it('sets disabled property', () => {
    const component = new EonSlider();
    component.disabled = true;
    expect(component.disabled).toBe(true);
  });

  it('sets readOnly property', () => {
    const component = new EonSlider();
    component.readOnly = true;
    expect(component.readOnly).toBe(true);
  });

  it('sets required property', () => {
    const component = new EonSlider();
    component.required = true;
    expect(component.required).toBe(true);
  });

  it('sets invalid property', () => {
    const component = new EonSlider();
    component.invalid = true;
    expect(component.invalid).toBe(true);
  });

  it('sets helpText property', () => {
    const component = new EonSlider();
    component.helpText = 'test-value';
    expect(component.helpText).toBe('test-value');
  });

  it('sets errorText property', () => {
    const component = new EonSlider();
    component.errorText = 'test-value';
    expect(component.errorText).toBe('test-value');
  });

  it('sets showLabels property', () => {
    const component = new EonSlider();
    component.showLabels = true;
    expect(component.showLabels).toBe(true);
  });

  it('sets showTooltip property', () => {
    const component = new EonSlider();
    component.showTooltip = true;
    expect(component.showTooltip).toBe(true);
  });

  it('sets showRangeFill property', () => {
    const component = new EonSlider();
    component.showRangeFill = true;
    expect(component.showRangeFill).toBe(true);
  });

  it('sets showTicks property', () => {
    const component = new EonSlider();
    component.showTicks = true;
    expect(component.showTicks).toBe(true);
  });

  it('sets showTickLabels property', () => {
    const component = new EonSlider();
    component.showTickLabels = true;
    expect(component.showTickLabels).toBe(true);
  });

  it('sets tickInterval property', () => {
    const component = new EonSlider();
    component.tickInterval = 999;
    expect(component.tickInterval).toBe(999);
  });

  it('sets valuePrefix property', () => {
    const component = new EonSlider();
    component.valuePrefix = 'test-value';
    expect(component.valuePrefix).toBe('test-value');
  });

  it('sets valueSuffix property', () => {
    const component = new EonSlider();
    component.valueSuffix = 'test-value';
    expect(component.valueSuffix).toBe('test-value');
  });

  it('sets locale property', () => {
    const component = new EonSlider();
    component.locale = 'test-value';
    expect(component.locale).toBe('test-value');
  });

  it('sets currency property', () => {
    const component = new EonSlider();
    component.currency = 'test-value';
    expect(component.currency).toBe('test-value');
  });

  it('sets unit property', () => {
    const component = new EonSlider();
    component.unit = 'test-value';
    expect(component.unit).toBe('test-value');
  });

  it('sets fractionDigits property', () => {
    const component = new EonSlider();
    component.fractionDigits = 999;
    expect(component.fractionDigits).toBe(999);
  });

});
