import { describe, expect, it } from 'vitest';
import { EonLoadPanel } from './load-panel';

describe('EonLoadPanel', () => {
  it('has default values', () => {
    const component = new EonLoadPanel();
    expect(component.visible).toBe(false);
    expect(component.heading).toBe('');
    expect(component.message).toBe('Loading...');
    expect(component.description).toBe('');
    expect(component.showIndicator).toBe(true);
    expect(component.showPane).toBe(true);
    expect(component.showOverlay).toBe(true);
    expect(component.progressValue).toBe(-1);
    expect(component.showCancelButton).toBe(false);
    expect(component.cancelLabel).toBe('Cancel');
    expect(component.closeOnOutsideClick).toBe(false);
    expect(component.coverViewport).toBe(false);
  });

  it('sets visible property', () => {
    const component = new EonLoadPanel();
    component.visible = true;
    expect(component.visible).toBe(true);
  });

  it('sets heading property', () => {
    const component = new EonLoadPanel();
    component.heading = 'test-value';
    expect(component.heading).toBe('test-value');
  });

  it('sets message property', () => {
    const component = new EonLoadPanel();
    component.message = 'test-value';
    expect(component.message).toBe('test-value');
  });

  it('sets description property', () => {
    const component = new EonLoadPanel();
    component.description = 'test-value';
    expect(component.description).toBe('test-value');
  });

  it('sets showIndicator property', () => {
    const component = new EonLoadPanel();
    component.showIndicator = true;
    expect(component.showIndicator).toBe(true);
  });

  it('sets showPane property', () => {
    const component = new EonLoadPanel();
    component.showPane = true;
    expect(component.showPane).toBe(true);
  });

  it('sets showOverlay property', () => {
    const component = new EonLoadPanel();
    component.showOverlay = true;
    expect(component.showOverlay).toBe(true);
  });

  it('sets progressValue property', () => {
    const component = new EonLoadPanel();
    component.progressValue = 999;
    expect(component.progressValue).toBe(999);
  });

  it('sets showCancelButton property', () => {
    const component = new EonLoadPanel();
    component.showCancelButton = true;
    expect(component.showCancelButton).toBe(true);
  });

  it('sets cancelLabel property', () => {
    const component = new EonLoadPanel();
    component.cancelLabel = 'test-value';
    expect(component.cancelLabel).toBe('test-value');
  });

  it('sets closeOnOutsideClick property', () => {
    const component = new EonLoadPanel();
    component.closeOnOutsideClick = true;
    expect(component.closeOnOutsideClick).toBe(true);
  });

  it('sets coverViewport property', () => {
    const component = new EonLoadPanel();
    component.coverViewport = true;
    expect(component.coverViewport).toBe(true);
  });

});
