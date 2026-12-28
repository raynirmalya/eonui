import { describe, expect, it } from 'vitest';
import { EonAvatar } from './avatar';

describe('EonAvatar', () => {
  it('has default values', () => {
    const component = new EonAvatar();
    expect(component.name).toBe('');
    expect(component.src).toBe('');
  });

  it('sets name property', () => {
    const component = new EonAvatar();
    component.name = 'test-value';
    expect(component.name).toBe('test-value');
  });

  it('sets src property', () => {
    const component = new EonAvatar();
    component.src = 'test-value';
    expect(component.src).toBe('test-value');
  });

});
