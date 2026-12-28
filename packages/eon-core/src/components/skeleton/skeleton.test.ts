import { describe, expect, it } from 'vitest';
import { EonSkeleton } from './skeleton';

describe('EonSkeleton', () => {
  it('has default values', () => {
    const component = new EonSkeleton();
    expect(component.width).toBe('100%');
    expect(component.height).toBe('1rem');
    expect(component.radius).toBe('0.5rem');
  });

  it('sets width property', () => {
    const component = new EonSkeleton();
    component.width = 'test-value';
    expect(component.width).toBe('test-value');
  });

  it('sets height property', () => {
    const component = new EonSkeleton();
    component.height = 'test-value';
    expect(component.height).toBe('test-value');
  });

  it('sets radius property', () => {
    const component = new EonSkeleton();
    component.radius = 'test-value';
    expect(component.radius).toBe('test-value');
  });

});
