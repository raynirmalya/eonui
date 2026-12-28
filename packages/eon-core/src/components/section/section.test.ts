import { describe, expect, it } from 'vitest';
import { EonSection } from './section';

describe('EonSection', () => {
  it('has default values', () => {
    const component = new EonSection();
    expect(component.heading).toBe('');
    expect(component.description).toBe('');
  });

  it('sets heading property', () => {
    const component = new EonSection();
    component.heading = 'test-value';
    expect(component.heading).toBe('test-value');
  });

  it('sets description property', () => {
    const component = new EonSection();
    component.description = 'test-value';
    expect(component.description).toBe('test-value');
  });

});
