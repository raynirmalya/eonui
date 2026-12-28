import { describe, expect, it } from 'vitest';
import { EonSplitter } from './splitter';

describe('EonSplitter', () => {
  it('has default values', () => {
    const component = new EonSplitter();
    expect(component.position).toBe(35);
    expect(component.min).toBe(15);
    expect(component.max).toBe(85);
    expect(component.step).toBe(1);
    expect(component.keyboardResizeStep).toBe(5);
    expect(component.collapsible).toBe(false);
    expect(component.collapsed).toBe(false);
    expect(component.ariaLabel).toBe('Splitter');
    expect(component.startLabel).toBe('Start pane');
    expect(component.endLabel).toBe('End pane');
  });

  it('sets position property', () => {
    const component = new EonSplitter();
    component.position = 999;
    expect(component.position).toBe(999);
  });

  it('sets min property', () => {
    const component = new EonSplitter();
    component.min = 999;
    expect(component.min).toBe(999);
  });

  it('sets max property', () => {
    const component = new EonSplitter();
    component.max = 999;
    expect(component.max).toBe(999);
  });

  it('sets step property', () => {
    const component = new EonSplitter();
    component.step = 999;
    expect(component.step).toBe(999);
  });

  it('sets keyboardResizeStep property', () => {
    const component = new EonSplitter();
    component.keyboardResizeStep = 999;
    expect(component.keyboardResizeStep).toBe(999);
  });

  it('sets collapsible property', () => {
    const component = new EonSplitter();
    component.collapsible = true;
    expect(component.collapsible).toBe(true);
  });

  it('sets collapsed property', () => {
    const component = new EonSplitter();
    component.collapsed = true;
    expect(component.collapsed).toBe(true);
  });

  it('sets ariaLabel property', () => {
    const component = new EonSplitter();
    component.ariaLabel = 'test-value';
    expect(component.ariaLabel).toBe('test-value');
  });

  it('sets startLabel property', () => {
    const component = new EonSplitter();
    component.startLabel = 'test-value';
    expect(component.startLabel).toBe('test-value');
  });

  it('sets endLabel property', () => {
    const component = new EonSplitter();
    component.endLabel = 'test-value';
    expect(component.endLabel).toBe('test-value');
  });

});
