import { describe, expect, it } from 'vitest';
import { EonToolbar } from './toolbar';

describe('EonToolbar', () => {
  it('has default values', () => {
    const component = new EonToolbar();
    expect(component.sticky).toBe(false);
    expect(component.dividers).toBe(false);
    expect(component.ariaLabel).toBe('Toolbar');
    expect(component.wrap).toBe(true);
    expect(component.ariaDescription).toBe('');
  });

  it('sets sticky property', () => {
    const component = new EonToolbar();
    component.sticky = true;
    expect(component.sticky).toBe(true);
  });

  it('sets dividers property', () => {
    const component = new EonToolbar();
    component.dividers = true;
    expect(component.dividers).toBe(true);
  });

  it('sets ariaLabel property', () => {
    const component = new EonToolbar();
    component.ariaLabel = 'test-value';
    expect(component.ariaLabel).toBe('test-value');
  });

  it('sets wrap property', () => {
    const component = new EonToolbar();
    component.wrap = true;
    expect(component.wrap).toBe(true);
  });

  it('sets ariaDescription property', () => {
    const component = new EonToolbar();
    component.ariaDescription = 'test-value';
    expect(component.ariaDescription).toBe('test-value');
  });

});
