import { describe, expect, it } from 'vitest';
import { EonRangeSlider } from './range-slider';

describe('EonRangeSlider', () => {
  it('has default values', () => {
    const component = new EonRangeSlider();
    expect(component.name).toBe('');
    expect(component.label).toBe('');
    expect(component.start).toBe(20);
    expect(component.end).toBe(80);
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
    expect(component.showTooltips).toBe(false);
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
    const component = new EonRangeSlider();
    component.name = 'test-value';
    expect(component.name).toBe('test-value');
  });

  it('sets label property', () => {
    const component = new EonRangeSlider();
    component.label = 'test-value';
    expect(component.label).toBe('test-value');
  });

  it('sets start property', () => {
    const component = new EonRangeSlider();
    component.start = 999;
    expect(component.start).toBe(999);
  });

  it('sets end property', () => {
    const component = new EonRangeSlider();
    component.end = 999;
    expect(component.end).toBe(999);
  });

  it('sets min property', () => {
    const component = new EonRangeSlider();
    component.min = 999;
    expect(component.min).toBe(999);
  });

  it('sets max property', () => {
    const component = new EonRangeSlider();
    component.max = 999;
    expect(component.max).toBe(999);
  });

  it('sets step property', () => {
    const component = new EonRangeSlider();
    component.step = 999;
    expect(component.step).toBe(999);
  });

  it('sets disabled property', () => {
    const component = new EonRangeSlider();
    component.disabled = true;
    expect(component.disabled).toBe(true);
  });

  it('sets readOnly property', () => {
    const component = new EonRangeSlider();
    component.readOnly = true;
    expect(component.readOnly).toBe(true);
  });

  it('sets required property', () => {
    const component = new EonRangeSlider();
    component.required = true;
    expect(component.required).toBe(true);
  });

  it('sets invalid property', () => {
    const component = new EonRangeSlider();
    component.invalid = true;
    expect(component.invalid).toBe(true);
  });

  it('sets helpText property', () => {
    const component = new EonRangeSlider();
    component.helpText = 'test-value';
    expect(component.helpText).toBe('test-value');
  });

  it('sets errorText property', () => {
    const component = new EonRangeSlider();
    component.errorText = 'test-value';
    expect(component.errorText).toBe('test-value');
  });

  it('sets showLabels property', () => {
    const component = new EonRangeSlider();
    component.showLabels = true;
    expect(component.showLabels).toBe(true);
  });

  it('sets showTooltips property', () => {
    const component = new EonRangeSlider();
    component.showTooltips = true;
    expect(component.showTooltips).toBe(true);
  });

  it('sets showRangeFill property', () => {
    const component = new EonRangeSlider();
    component.showRangeFill = true;
    expect(component.showRangeFill).toBe(true);
  });

  it('sets showTicks property', () => {
    const component = new EonRangeSlider();
    component.showTicks = true;
    expect(component.showTicks).toBe(true);
  });

  it('sets showTickLabels property', () => {
    const component = new EonRangeSlider();
    component.showTickLabels = true;
    expect(component.showTickLabels).toBe(true);
  });

  it('sets tickInterval property', () => {
    const component = new EonRangeSlider();
    component.tickInterval = 999;
    expect(component.tickInterval).toBe(999);
  });

  it('sets valuePrefix property', () => {
    const component = new EonRangeSlider();
    component.valuePrefix = 'test-value';
    expect(component.valuePrefix).toBe('test-value');
  });

  it('sets valueSuffix property', () => {
    const component = new EonRangeSlider();
    component.valueSuffix = 'test-value';
    expect(component.valueSuffix).toBe('test-value');
  });

  it('sets locale property', () => {
    const component = new EonRangeSlider();
    component.locale = 'test-value';
    expect(component.locale).toBe('test-value');
  });

  it('sets currency property', () => {
    const component = new EonRangeSlider();
    component.currency = 'test-value';
    expect(component.currency).toBe('test-value');
  });

  it('sets unit property', () => {
    const component = new EonRangeSlider();
    component.unit = 'test-value';
    expect(component.unit).toBe('test-value');
  });

  it('sets fractionDigits property', () => {
    const component = new EonRangeSlider();
    component.fractionDigits = 999;
    expect(component.fractionDigits).toBe(999);
  });

});
