import { describe, expect, it } from 'vitest';
import { EonTabs } from './tabs';

describe('EonTabs', () => {
  it('has default values', () => {
    const component = new EonTabs();
    expect(component.labels).toBe('');
  });

  it('sets labels property', () => {
    const component = new EonTabs();
    component.labels = 'test-value';
    expect(component.labels).toBe('test-value');
  });

});
