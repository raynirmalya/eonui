import { describe, expect, it } from 'vitest';
import { EonStack } from './stack';

describe('EonStack', () => {
  it('has default values', () => {
    const component = new EonStack();
    expect(component.gap).toBe('1rem');
  });

  it('sets gap property', () => {
    const component = new EonStack();
    component.gap = 'test-value';
    expect(component.gap).toBe('test-value');
  });

});
