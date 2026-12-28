import { describe, expect, it } from 'vitest';
import { EonResizable } from './resizable';

describe('EonResizable', () => {
  it('has default values', () => {
    const component = new EonResizable();
    expect(component.width).toBe(420);
    expect(component.height).toBe(260);
    expect(component.minWidth).toBe(240);
    expect(component.maxWidth).toBe(960);
    expect(component.minHeight).toBe(160);
    expect(component.maxHeight).toBe(720);
    expect(component.handles).toBe('right bottom');
    expect(component.keepAspectRatio).toBe(false);
    expect(component.disabled).toBe(false);
    expect(component.step).toBe(8);
    expect(component.showSizeLabel).toBe(false);
    expect(component.ariaLabel).toBe('Resizable surface');
  });

  it('sets width property', () => {
    const component = new EonResizable();
    component.width = 999;
    expect(component.width).toBe(999);
  });

  it('sets height property', () => {
    const component = new EonResizable();
    component.height = 999;
    expect(component.height).toBe(999);
  });

  it('sets minWidth property', () => {
    const component = new EonResizable();
    component.minWidth = 999;
    expect(component.minWidth).toBe(999);
  });

  it('sets maxWidth property', () => {
    const component = new EonResizable();
    component.maxWidth = 999;
    expect(component.maxWidth).toBe(999);
  });

  it('sets minHeight property', () => {
    const component = new EonResizable();
    component.minHeight = 999;
    expect(component.minHeight).toBe(999);
  });

  it('sets maxHeight property', () => {
    const component = new EonResizable();
    component.maxHeight = 999;
    expect(component.maxHeight).toBe(999);
  });

  it('sets handles property', () => {
    const component = new EonResizable();
    component.handles = 'test-value';
    expect(component.handles).toBe('test-value');
  });

  it('sets keepAspectRatio property', () => {
    const component = new EonResizable();
    component.keepAspectRatio = true;
    expect(component.keepAspectRatio).toBe(true);
  });

  it('sets disabled property', () => {
    const component = new EonResizable();
    component.disabled = true;
    expect(component.disabled).toBe(true);
  });

  it('sets step property', () => {
    const component = new EonResizable();
    component.step = 999;
    expect(component.step).toBe(999);
  });

  it('sets showSizeLabel property', () => {
    const component = new EonResizable();
    component.showSizeLabel = true;
    expect(component.showSizeLabel).toBe(true);
  });

  it('sets ariaLabel property', () => {
    const component = new EonResizable();
    component.ariaLabel = 'test-value';
    expect(component.ariaLabel).toBe('test-value');
  });

});
