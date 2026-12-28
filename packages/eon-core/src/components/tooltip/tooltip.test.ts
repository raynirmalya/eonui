import { describe, expect, it } from 'vitest';
import { EonTooltip } from './tooltip';

describe('EonTooltip', () => {
  it('has default values', () => {
    const component = new EonTooltip();
    expect(component.open).toBe(false);
    expect(component.heading).toBe('');
    expect(component.text).toBe('');
    expect(component.showArrow).toBe(true);
    expect(component.disabled).toBe(false);
    expect(component.delay).toBe(80);
    expect(component.hideDelay).toBe(40);
    expect(component.maxWidth).toBe('18rem');
    expect(component.closeOnOutsideClick).toBe(true);
    expect(component.interactive).toBe(false);
  });

  it('sets open property', () => {
    const component = new EonTooltip();
    component.open = true;
    expect(component.open).toBe(true);
  });

  it('sets heading property', () => {
    const component = new EonTooltip();
    component.heading = 'test-value';
    expect(component.heading).toBe('test-value');
  });

  it('sets text property', () => {
    const component = new EonTooltip();
    component.text = 'test-value';
    expect(component.text).toBe('test-value');
  });

  it('sets showArrow property', () => {
    const component = new EonTooltip();
    component.showArrow = true;
    expect(component.showArrow).toBe(true);
  });

  it('sets disabled property', () => {
    const component = new EonTooltip();
    component.disabled = true;
    expect(component.disabled).toBe(true);
  });

  it('sets delay property', () => {
    const component = new EonTooltip();
    component.delay = 999;
    expect(component.delay).toBe(999);
  });

  it('sets hideDelay property', () => {
    const component = new EonTooltip();
    component.hideDelay = 999;
    expect(component.hideDelay).toBe(999);
  });

  it('sets maxWidth property', () => {
    const component = new EonTooltip();
    component.maxWidth = 'test-value';
    expect(component.maxWidth).toBe('test-value');
  });

  it('sets closeOnOutsideClick property', () => {
    const component = new EonTooltip();
    component.closeOnOutsideClick = true;
    expect(component.closeOnOutsideClick).toBe(true);
  });

  it('sets interactive property', () => {
    const component = new EonTooltip();
    component.interactive = true;
    expect(component.interactive).toBe(true);
  });

});
