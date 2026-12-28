import { describe, expect, it } from 'vitest';
import { EonSpinner } from './spinner';

describe('EonSpinner', () => {
  it('has default values', () => {
    const component = new EonSpinner();
    expect(component.label).toBe('Loading');
  });

  it('sets label property', () => {
    const component = new EonSpinner();
    component.label = 'test-value';
    expect(component.label).toBe('test-value');
  });

});
