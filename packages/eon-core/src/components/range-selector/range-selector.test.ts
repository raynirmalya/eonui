import { describe, expect, it } from 'vitest';
import { EonRangeSelector } from './range-selector';

describe('EonRangeSelector', () => {
  it('has default values', () => {
    const component = new EonRangeSelector();
    expect(component.name).toBe('');
    expect(component.required).toBe(false);
    expect(component.invalid).toBe(false);
    expect(component.errorText).toBe('');
    expect(component.heading).toBe('Select range');
    expect(component.start).toBe(40000);
    expect(component.end).toBe(80000);
    expect(component.min).toBe(15000);
    expect(component.max).toBe(150000);
    expect(component.ticks).toBe('');
    expect(component.step).toBe(1000);
    expect(component.minRange).toBe(0);
    expect(component.maxRange).toBe(0);
    expect(component.disabled).toBe(false);
    expect(component.readOnly).toBe(false);
    expect(component.showTicks).toBe(true);
    expect(component.showValueLabels).toBe(true);
  });

  it('sets name property', () => {
    const component = new EonRangeSelector();
    component.name = 'test-value';
    expect(component.name).toBe('test-value');
  });

  it('sets required property', () => {
    const component = new EonRangeSelector();
    component.required = true;
    expect(component.required).toBe(true);
  });

  it('sets invalid property', () => {
    const component = new EonRangeSelector();
    component.invalid = true;
    expect(component.invalid).toBe(true);
  });

  it('sets errorText property', () => {
    const component = new EonRangeSelector();
    component.errorText = 'test-value';
    expect(component.errorText).toBe('test-value');
  });

  it('sets heading property', () => {
    const component = new EonRangeSelector();
    component.heading = 'test-value';
    expect(component.heading).toBe('test-value');
  });

  it('sets start property', () => {
    const component = new EonRangeSelector();
    component.start = 999;
    expect(component.start).toBe(999);
  });

  it('sets end property', () => {
    const component = new EonRangeSelector();
    component.end = 999;
    expect(component.end).toBe(999);
  });

  it('sets min property', () => {
    const component = new EonRangeSelector();
    component.min = 999;
    expect(component.min).toBe(999);
  });

  it('sets max property', () => {
    const component = new EonRangeSelector();
    component.max = 999;
    expect(component.max).toBe(999);
  });

  it('sets ticks property', () => {
    const component = new EonRangeSelector();
    component.ticks = 'test-value';
    expect(component.ticks).toBe('test-value');
  });

  it('sets step property', () => {
    const component = new EonRangeSelector();
    component.step = 999;
    expect(component.step).toBe(999);
  });

  it('sets minRange property', () => {
    const component = new EonRangeSelector();
    component.minRange = 999;
    expect(component.minRange).toBe(999);
  });

  it('sets maxRange property', () => {
    const component = new EonRangeSelector();
    component.maxRange = 999;
    expect(component.maxRange).toBe(999);
  });

  it('sets disabled property', () => {
    const component = new EonRangeSelector();
    component.disabled = true;
    expect(component.disabled).toBe(true);
  });

  it('sets readOnly property', () => {
    const component = new EonRangeSelector();
    component.readOnly = true;
    expect(component.readOnly).toBe(true);
  });

  it('sets showTicks property', () => {
    const component = new EonRangeSelector();
    component.showTicks = true;
    expect(component.showTicks).toBe(true);
  });

  it('sets showValueLabels property', () => {
    const component = new EonRangeSelector();
    component.showValueLabels = true;
    expect(component.showValueLabels).toBe(true);
  });

});
