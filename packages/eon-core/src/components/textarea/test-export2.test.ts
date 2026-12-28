import { describe, expect, it } from 'vitest';
import * as components from '../index';

describe('components index', () => {
  it('exports Textarea', () => {
    console.log('Textarea from components:', typeof components.Textarea);
    expect(components.Textarea).toBeDefined();
  });
  
  it('exports EonTextarea', () => {
    console.log('EonTextarea from components:', typeof components.EonTextarea);
    expect(components.EonTextarea).toBeDefined();
  });
});
