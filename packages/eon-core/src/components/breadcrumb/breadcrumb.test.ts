import { describe, expect, it } from 'vitest';
import { EonBreadcrumb } from './breadcrumb';

describe('EonBreadcrumb', () => {
  it('has default values', () => {
    const component = new EonBreadcrumb();
    expect(component.items).toBe('');
    expect(component.separator).toBe('/');
  });

  it('sets items property', () => {
    const component = new EonBreadcrumb();
    component.items = 'test-value';
    expect(component.items).toBe('test-value');
  });

  it('sets separator property', () => {
    const component = new EonBreadcrumb();
    component.separator = 'test-value';
    expect(component.separator).toBe('test-value');
  });

});
