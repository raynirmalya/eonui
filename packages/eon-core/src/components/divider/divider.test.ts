import { describe, expect, it } from 'vitest';
import { EonDivider } from './divider';

describe('EonDivider', () => {
  it('has default values', () => {
    const component = new EonDivider();
    expect(component.orientation).toBe('horizontal');
  });

  it('sets orientation property', () => {
    const component = new EonDivider();
    component.orientation = 'vertical';
    expect(component.orientation).toBe('vertical');
  });
});
