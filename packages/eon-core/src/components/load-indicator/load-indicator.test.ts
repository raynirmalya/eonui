import { describe, expect, it } from 'vitest';
import { EonLoadIndicator } from './load-indicator';

describe('EonLoadIndicator', () => {
  it('has default values', () => {
    const component = new EonLoadIndicator();
    expect(component.visible).toBe(true);
    expect(component.label).toBe('Loading');
    expect(component.message).toBe('');
    expect(component.showLabel).toBe(false);
  });

  it('sets visible property', () => {
    const component = new EonLoadIndicator();
    component.visible = true;
    expect(component.visible).toBe(true);
  });

  it('sets label property', () => {
    const component = new EonLoadIndicator();
    component.label = 'test-value';
    expect(component.label).toBe('test-value');
  });

  it('sets message property', () => {
    const component = new EonLoadIndicator();
    component.message = 'test-value';
    expect(component.message).toBe('test-value');
  });

  it('sets showLabel property', () => {
    const component = new EonLoadIndicator();
    component.showLabel = true;
    expect(component.showLabel).toBe(true);
  });

});
