import { describe, expect, it } from 'vitest';
import { EonGrid } from './grid';

describe('EonGrid', () => {
  it('has default values', () => {
    const component = new EonGrid();
    expect(component.min).toBe('16rem');
    expect(component.gap).toBe('1rem');
  });

  it('sets min property', () => {
    const component = new EonGrid();
    component.min = 'test-value';
    expect(component.min).toBe('test-value');
  });

  it('sets gap property', () => {
    const component = new EonGrid();
    component.gap = 'test-value';
    expect(component.gap).toBe('test-value');
  });

});
