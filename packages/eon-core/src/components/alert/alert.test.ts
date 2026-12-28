import { describe, expect, it } from 'vitest';
import { EonAlert } from './alert';

describe('EonAlert', () => {
  it('has default values', () => {
    const component = new EonAlert();
    expect(component.heading).toBe('');
  });

  it('sets heading property', () => {
    const component = new EonAlert();
    component.heading = 'test-value';
    expect(component.heading).toBe('test-value');
  });

});
