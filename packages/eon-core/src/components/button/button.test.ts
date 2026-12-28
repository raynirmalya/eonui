import { describe, expect, it } from 'vitest';
import { EonButton } from './button';

describe('EonButton', () => {
  it('has default values', () => {
    const component = new EonButton();
    expect(component.disabled).toBe(false);
    expect(component.loading).toBe(false);
  });

  it('sets disabled property', () => {
    const component = new EonButton();
    component.disabled = true;
    expect(component.disabled).toBe(true);
  });

  it('sets loading property', () => {
    const component = new EonButton();
    component.loading = true;
    expect(component.loading).toBe(true);
  });

});
