import { describe, expect, it } from 'vitest';
import { EonChip } from './chip';

describe('EonChip', () => {
  it('has default values', () => {
    const component = new EonChip();
    expect(component.removable).toBe(false);
    expect(component.disabled).toBe(false);
    expect(component.removeLabel).toBe('Remove');
  });

  it('sets removable property', () => {
    const component = new EonChip();
    component.removable = true;
    expect(component.removable).toBe(true);
  });

  it('sets disabled property', () => {
    const component = new EonChip();
    component.disabled = true;
    expect(component.disabled).toBe(true);
  });

  it('sets removeLabel property', () => {
    const component = new EonChip();
    component.removeLabel = 'test-value';
    expect(component.removeLabel).toBe('test-value');
  });

});
