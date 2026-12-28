import { describe, expect, it } from 'vitest';
import { EonBadge } from './badge';

describe('EonBadge', () => {
  it('has default values', () => {
    const component = new EonBadge();
    expect(component.tone).toBe('neutral');
  });

  it('sets tone property', () => {
    const component = new EonBadge();
    component.tone = 'primary';
    expect(component.tone).toBe('primary');
  });
});
