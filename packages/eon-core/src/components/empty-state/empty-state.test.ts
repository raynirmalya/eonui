import { describe, expect, it } from 'vitest';
import { EonEmptyState } from './empty-state';

describe('EonEmptyState', () => {
  it('has default values', () => {
    const component = new EonEmptyState();
    expect(component.heading).toBe('');
    expect(component.description).toBe('');
  });

  it('sets heading property', () => {
    const component = new EonEmptyState();
    component.heading = 'test-value';
    expect(component.heading).toBe('test-value');
  });

  it('sets description property', () => {
    const component = new EonEmptyState();
    component.description = 'test-value';
    expect(component.description).toBe('test-value');
  });

});
