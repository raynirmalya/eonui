import { describe, expect, it } from 'vitest';
import { EonPopover } from './popover';

describe('EonPopover', () => {
  it('has default values', () => {
    const component = new EonPopover();
    expect(component.open).toBe(false);
    expect(component.triggerLabel).toBe('Toggle popover');
    expect(component.label).toBe('Popover');
    expect(component.heading).toBe('');
    expect(component.description).toBe('');
    expect(component.closeOnOutsideClick).toBe(true);
    expect(component.showCloseButton).toBe(true);
    expect(component.showArrow).toBe(true);
    expect(component.offset).toBe(8);
    expect(component.width).toBe('');
    expect(component.renderInViewport).toBe(false);
  });

  it('sets open property', () => {
    const component = new EonPopover();
    component.open = true;
    expect(component.open).toBe(true);
  });

  it('sets triggerLabel property', () => {
    const component = new EonPopover();
    component.triggerLabel = 'test-value';
    expect(component.triggerLabel).toBe('test-value');
  });

  it('sets label property', () => {
    const component = new EonPopover();
    component.label = 'test-value';
    expect(component.label).toBe('test-value');
  });

  it('sets heading property', () => {
    const component = new EonPopover();
    component.heading = 'test-value';
    expect(component.heading).toBe('test-value');
  });

  it('sets description property', () => {
    const component = new EonPopover();
    component.description = 'test-value';
    expect(component.description).toBe('test-value');
  });

  it('sets closeOnOutsideClick property', () => {
    const component = new EonPopover();
    component.closeOnOutsideClick = true;
    expect(component.closeOnOutsideClick).toBe(true);
  });

  it('sets showCloseButton property', () => {
    const component = new EonPopover();
    component.showCloseButton = true;
    expect(component.showCloseButton).toBe(true);
  });

  it('sets showArrow property', () => {
    const component = new EonPopover();
    component.showArrow = true;
    expect(component.showArrow).toBe(true);
  });

  it('sets offset property', () => {
    const component = new EonPopover();
    component.offset = 999;
    expect(component.offset).toBe(999);
  });

  it('sets width property', () => {
    const component = new EonPopover();
    component.width = 'test-value';
    expect(component.width).toBe('test-value');
  });

  it('sets renderInViewport property', () => {
    const component = new EonPopover();
    component.renderInViewport = true;
    expect(component.renderInViewport).toBe(true);
  });

});
