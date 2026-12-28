import { describe, expect, it } from 'vitest';
import { EonPopup } from './popup';

describe('EonPopup', () => {
  it('has default values', () => {
    const component = new EonPopup();
    expect(component.open).toBe(false);
    expect(component.heading).toBe('Popup');
    expect(component.ariaDescription).toBe('');
    expect(component.description).toBe('');
    expect(component.eyebrow).toBe('');
    expect(component.status).toBe('');
    expect(component.closeOnOutsideClick).toBe(true);
    expect(component.showCloseButton).toBe(true);
    expect(component.showOverlay).toBe(true);
    expect(component.hideOnEscape).toBe(true);
    expect(component.width).toBe('');
    expect(component.height).toBe('');
    expect(component.fullScreen).toBe(false);
    expect(component.showHeader).toBe(true);
    expect(component.showFooter).toBe(true);
    expect(component.stickyFooter).toBe(false);
    expect(component.showHandle).toBe(false);
    expect(component.closeLabel).toBe('Close popup');
    expect(component.maxHeight).toBe('');
  });

  it('sets open property', () => {
    const component = new EonPopup();
    component.open = true;
    expect(component.open).toBe(true);
  });

  it('sets heading property', () => {
    const component = new EonPopup();
    component.heading = 'test-value';
    expect(component.heading).toBe('test-value');
  });

  it('sets ariaDescription property', () => {
    const component = new EonPopup();
    component.ariaDescription = 'test-value';
    expect(component.ariaDescription).toBe('test-value');
  });

  it('sets description property', () => {
    const component = new EonPopup();
    component.description = 'test-value';
    expect(component.description).toBe('test-value');
  });

  it('sets eyebrow property', () => {
    const component = new EonPopup();
    component.eyebrow = 'test-value';
    expect(component.eyebrow).toBe('test-value');
  });

  it('sets status property', () => {
    const component = new EonPopup();
    component.status = 'test-value';
    expect(component.status).toBe('test-value');
  });

  it('sets closeOnOutsideClick property', () => {
    const component = new EonPopup();
    component.closeOnOutsideClick = true;
    expect(component.closeOnOutsideClick).toBe(true);
  });

  it('sets showCloseButton property', () => {
    const component = new EonPopup();
    component.showCloseButton = true;
    expect(component.showCloseButton).toBe(true);
  });

  it('sets showOverlay property', () => {
    const component = new EonPopup();
    component.showOverlay = true;
    expect(component.showOverlay).toBe(true);
  });

  it('sets hideOnEscape property', () => {
    const component = new EonPopup();
    component.hideOnEscape = true;
    expect(component.hideOnEscape).toBe(true);
  });

  it('sets width property', () => {
    const component = new EonPopup();
    component.width = 'test-value';
    expect(component.width).toBe('test-value');
  });

  it('sets height property', () => {
    const component = new EonPopup();
    component.height = 'test-value';
    expect(component.height).toBe('test-value');
  });

  it('sets fullScreen property', () => {
    const component = new EonPopup();
    component.fullScreen = true;
    expect(component.fullScreen).toBe(true);
  });

  it('sets showHeader property', () => {
    const component = new EonPopup();
    component.showHeader = true;
    expect(component.showHeader).toBe(true);
  });

  it('sets showFooter property', () => {
    const component = new EonPopup();
    component.showFooter = true;
    expect(component.showFooter).toBe(true);
  });

  it('sets stickyFooter property', () => {
    const component = new EonPopup();
    component.stickyFooter = true;
    expect(component.stickyFooter).toBe(true);
  });

  it('sets showHandle property', () => {
    const component = new EonPopup();
    component.showHandle = true;
    expect(component.showHandle).toBe(true);
  });

  it('sets closeLabel property', () => {
    const component = new EonPopup();
    component.closeLabel = 'test-value';
    expect(component.closeLabel).toBe('test-value');
  });

  it('sets maxHeight property', () => {
    const component = new EonPopup();
    component.maxHeight = 'test-value';
    expect(component.maxHeight).toBe('test-value');
  });

});
