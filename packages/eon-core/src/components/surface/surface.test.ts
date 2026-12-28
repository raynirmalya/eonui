import { describe, expect, it } from 'vitest';
import { EonSurface } from './surface';

describe('EonSurface', () => {
  it('has default values', () => {
    const component = new EonSurface();
    expect(component.elevated).toBe(false);
  });

  it('sets elevated property', () => {
    const component = new EonSurface();
    component.elevated = true;
    expect(component.elevated).toBe(true);
  });

});
