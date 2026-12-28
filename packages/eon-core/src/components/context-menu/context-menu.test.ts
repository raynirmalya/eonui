import { describe, expect, it } from 'vitest';
import { EonContextMenu } from './context-menu';

describe('EonContextMenu', () => {
  it('has default values', () => {
    const component = new EonContextMenu();
    expect(component.items).toBe('');
    expect(component.open).toBe(false);
    expect(component.value).toBe('');
    expect(component.ariaLabel).toBe('Context menu');
    expect(component.showDescriptions).toBe(true);
    expect(component.showSelectionIndicator).toBe(true);
    expect(component.closeOnOutsideClick).toBe(true);
    expect(component.closeOnSelect).toBe(true);
    expect(component.longPressDelay).toBe(420);
  });

  it('sets items property', () => {
    const component = new EonContextMenu();
    component.items = 'test-value';
    expect(component.items).toBe('test-value');
  });

  it('sets open property', () => {
    const component = new EonContextMenu();
    component.open = true;
    expect(component.open).toBe(true);
  });

  it('sets value property', () => {
    const component = new EonContextMenu();
    component.value = 'test-value';
    expect(component.value).toBe('test-value');
  });

  it('sets ariaLabel property', () => {
    const component = new EonContextMenu();
    component.ariaLabel = 'test-value';
    expect(component.ariaLabel).toBe('test-value');
  });

  it('sets showDescriptions property', () => {
    const component = new EonContextMenu();
    component.showDescriptions = true;
    expect(component.showDescriptions).toBe(true);
  });

  it('sets showSelectionIndicator property', () => {
    const component = new EonContextMenu();
    component.showSelectionIndicator = true;
    expect(component.showSelectionIndicator).toBe(true);
  });

  it('sets closeOnOutsideClick property', () => {
    const component = new EonContextMenu();
    component.closeOnOutsideClick = true;
    expect(component.closeOnOutsideClick).toBe(true);
  });

  it('sets closeOnSelect property', () => {
    const component = new EonContextMenu();
    component.closeOnSelect = true;
    expect(component.closeOnSelect).toBe(true);
  });

  it('sets longPressDelay property', () => {
    const component = new EonContextMenu();
    component.longPressDelay = 999;
    expect(component.longPressDelay).toBe(999);
  });

});
