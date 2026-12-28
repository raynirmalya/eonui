import { describe, expect, it } from 'vitest';

// Check what's exported from textarea.tsx directly
import * as textareaModule from './textarea';

describe('textarea exports', () => {
  it('should have EonTextarea', () => {
    console.log('textarea.EonTextarea:', typeof textareaModule.EonTextarea);
    expect(textareaModule.EonTextarea).toBeDefined();
  });
  
  it('should have Textarea alias', () => {
    console.log('textarea.Textarea:', typeof textareaModule.Textra);
    expect(textareaModule.Textarea).toBeDefined();
  });
});
