import { describe, expect, it } from 'vitest';
import { EonIconButton } from './icon-button';

describe('EonIconButton', () => {
  it('has default values', () => {
    const component = new EonIconButton();
    expect(component.label).toBe('Icon button');
    expect(component.disabled).toBe(false);
    expect(component.loading).toBe(false);
  });

  it('sets label property', () => {
    const component = new EonIconButton();
    component.label = 'test-value';
    expect(component.label).toBe('test-value');
  });

  it('sets disabled property', () => {
    const component = new EonIconButton();
    component.disabled = true;
    expect(component.disabled).toBe(true);
  });

  it('sets loading property', () => {
    const component = new EonIconButton();
    component.loading = true;
    expect(component.loading).toBe(true);
  });

});
