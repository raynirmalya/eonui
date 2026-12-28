import { describe, expect, it } from 'vitest';
import { EonActionSheet } from './action-sheet';

describe('EonActionSheet', () => {
  it('has default values', () => {
    const component = new EonActionSheet();
    expect(component.open).toBe(false);
    expect(component.heading).toBe('Choose action');
    expect(component.description).toBe('');
    expect(component.items).toBe('');
    expect(component.value).toBe('');
    expect(component.showCancelButton).toBe(true);
    expect(component.showDescriptions).toBe(true);
    expect(component.showSelectionIndicator).toBe(true);
    expect(component.cancelText).toBe('Cancel');
    expect(component.closeOnOutsideClick).toBe(true);
    expect(component.showHandle).toBe(true);
    expect(component.width).toBe('');
    expect(component.fullScreen).toBe(false);
  });

  it('sets open property', () => {
    const component = new EonActionSheet();
    component.open = true;
    expect(component.open).toBe(true);
  });

  it('sets heading property', () => {
    const component = new EonActionSheet();
    component.heading = 'test-value';
    expect(component.heading).toBe('test-value');
  });

  it('sets description property', () => {
    const component = new EonActionSheet();
    component.description = 'test-value';
    expect(component.description).toBe('test-value');
  });

  it('sets items property', () => {
    const component = new EonActionSheet();
    component.items = 'test-value';
    expect(component.items).toBe('test-value');
  });

  it('sets value property', () => {
    const component = new EonActionSheet();
    component.value = 'test-value';
    expect(component.value).toBe('test-value');
  });

  it('sets showCancelButton property', () => {
    const component = new EonActionSheet();
    component.showCancelButton = true;
    expect(component.showCancelButton).toBe(true);
  });

  it('sets showDescriptions property', () => {
    const component = new EonActionSheet();
    component.showDescriptions = true;
    expect(component.showDescriptions).toBe(true);
  });

  it('sets showSelectionIndicator property', () => {
    const component = new EonActionSheet();
    component.showSelectionIndicator = true;
    expect(component.showSelectionIndicator).toBe(true);
  });

  it('sets cancelText property', () => {
    const component = new EonActionSheet();
    component.cancelText = 'test-value';
    expect(component.cancelText).toBe('test-value');
  });

  it('sets closeOnOutsideClick property', () => {
    const component = new EonActionSheet();
    component.closeOnOutsideClick = true;
    expect(component.closeOnOutsideClick).toBe(true);
  });

  it('sets showHandle property', () => {
    const component = new EonActionSheet();
    component.showHandle = true;
    expect(component.showHandle).toBe(true);
  });

  it('sets width property', () => {
    const component = new EonActionSheet();
    component.width = 'test-value';
    expect(component.width).toBe('test-value');
  });

  it('sets fullScreen property', () => {
    const component = new EonActionSheet();
    component.fullScreen = true;
    expect(component.fullScreen).toBe(true);
  });

});
