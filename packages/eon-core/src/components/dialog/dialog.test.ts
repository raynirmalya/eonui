import { describe, expect, it } from 'vitest';
import { EonDialog } from './dialog';

describe('EonDialog', () => {
  it('has default values', () => {
    const component = new EonDialog();
    expect(component.open).toBe(false);
    expect(component.label).toBe('Dialog');
    expect(component.heading).toBe('');
    expect(component.description).toBe('');
    expect(component.closeOnOutsideClick).toBe(true);
    expect(component.showCloseButton).toBe(true);
    expect(component.showOverlay).toBe(true);
    expect(component.hideOnEscape).toBe(true);
    expect(component.fullScreen).toBe(false);
    expect(component.width).toBe('');
    expect(component.closeLabel).toBe('Close dialog');
  });

  it('sets open property', () => {
    const component = new EonDialog();
    component.open = true;
    expect(component.open).toBe(true);
  });

  it('sets label property', () => {
    const component = new EonDialog();
    component.label = 'test-value';
    expect(component.label).toBe('test-value');
  });

  it('sets heading property', () => {
    const component = new EonDialog();
    component.heading = 'test-value';
    expect(component.heading).toBe('test-value');
  });

  it('sets description property', () => {
    const component = new EonDialog();
    component.description = 'test-value';
    expect(component.description).toBe('test-value');
  });

  it('sets closeOnOutsideClick property', () => {
    const component = new EonDialog();
    component.closeOnOutsideClick = true;
    expect(component.closeOnOutsideClick).toBe(true);
  });

  it('sets showCloseButton property', () => {
    const component = new EonDialog();
    component.showCloseButton = true;
    expect(component.showCloseButton).toBe(true);
  });

  it('sets showOverlay property', () => {
    const component = new EonDialog();
    component.showOverlay = true;
    expect(component.showOverlay).toBe(true);
  });

  it('sets hideOnEscape property', () => {
    const component = new EonDialog();
    component.hideOnEscape = true;
    expect(component.hideOnEscape).toBe(true);
  });

  it('sets fullScreen property', () => {
    const component = new EonDialog();
    component.fullScreen = true;
    expect(component.fullScreen).toBe(true);
  });

  it('sets width property', () => {
    const component = new EonDialog();
    component.width = 'test-value';
    expect(component.width).toBe('test-value');
  });

  it('sets closeLabel property', () => {
    const component = new EonDialog();
    component.closeLabel = 'test-value';
    expect(component.closeLabel).toBe('test-value');
  });

});
