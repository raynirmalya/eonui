import { describe, expect, it } from 'vitest';
import { EonCard } from './card';

describe('EonCard', () => {
  it('can be instantiated', () => {
    const component = new EonCard();
    expect(component).toBeDefined();
  });
});
