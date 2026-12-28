import { describe, expect, it } from 'vitest';
import { EonProgress } from './progress';

describe('EonProgress', () => {
  it('has default values', () => {
    const component = new EonProgress();
    expect(component.value).toBe(0);
    expect(component.label).toBe('');
    expect(component.helperText).toBe('');
    expect(component.showValueLabel).toBe(false);
    expect(component.valueSuffix).toBe('%');
    expect(component.indeterminate).toBe(false);
  });

  it('sets value property', () => {
    const component = new EonProgress();
    component.value = 999;
    expect(component.value).toBe(999);
  });

  it('sets label property', () => {
    const component = new EonProgress();
    component.label = 'test-value';
    expect(component.label).toBe('test-value');
  });

  it('sets helperText property', () => {
    const component = new EonProgress();
    component.helperText = 'test-value';
    expect(component.helperText).toBe('test-value');
  });

  it('sets showValueLabel property', () => {
    const component = new EonProgress();
    component.showValueLabel = true;
    expect(component.showValueLabel).toBe(true);
  });

  it('sets valueSuffix property', () => {
    const component = new EonProgress();
    component.valueSuffix = 'test-value';
    expect(component.valueSuffix).toBe('test-value');
  });

  it('sets indeterminate property', () => {
    const component = new EonProgress();
    component.indeterminate = true;
    expect(component.indeterminate).toBe(true);
  });

});
