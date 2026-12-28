import { describe, expect, it } from 'vitest';
import { EonDrawer } from './drawer';

describe('EonDrawer', () => {
  it('has default values', () => {
    const component = new EonDrawer();
    expect(component.open).toBe(false);
    expect(component.label).toBe('Drawer');
    expect(component.fullScreen).toBe(false);
  });

  it('sets open property', () => {
    const component = new EonDrawer();
    component.open = true;
    expect(component.open).toBe(true);
  });

  it('sets label property', () => {
    const component = new EonDrawer();
    component.label = 'test-value';
    expect(component.label).toBe('test-value');
  });

  it('sets fullScreen property', () => {
    const component = new EonDrawer();
    component.fullScreen = true;
    expect(component.fullScreen).toBe(true);
  });

});
