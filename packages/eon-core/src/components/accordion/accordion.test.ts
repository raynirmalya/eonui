import { describe, expect, it } from 'vitest';
import { EonAccordion } from './accordion';

describe('EonAccordion', () => {
  it('has default values', () => {
    const component = new EonAccordion();
    expect(component.summary).toBe('Details');
    expect(component.items).toBe('');
    expect(component.open).toBe(false);
    expect(component.value).toBe('');
    expect(component.multiple).toBe(false);
    expect(component.collapsible).toBe(true);
    expect(component.disabled).toBe(false);
    expect(component.readOnly).toBe(false);
    expect(component.animationDuration).toBe(220);
  });

  it('sets summary property', () => {
    const component = new EonAccordion();
    component.summary = 'test-value';
    expect(component.summary).toBe('test-value');
  });

  it('sets items property', () => {
    const component = new EonAccordion();
    component.items = 'test-value';
    expect(component.items).toBe('test-value');
  });

  it('sets open property', () => {
    const component = new EonAccordion();
    component.open = true;
    expect(component.open).toBe(true);
  });

  it('sets value property', () => {
    const component = new EonAccordion();
    component.value = 'test-value';
    expect(component.value).toBe('test-value');
  });

  it('sets multiple property', () => {
    const component = new EonAccordion();
    component.multiple = true;
    expect(component.multiple).toBe(true);
  });

  it('sets collapsible property', () => {
    const component = new EonAccordion();
    component.collapsible = true;
    expect(component.collapsible).toBe(true);
  });

  it('sets disabled property', () => {
    const component = new EonAccordion();
    component.disabled = true;
    expect(component.disabled).toBe(true);
  });

  it('sets readOnly property', () => {
    const component = new EonAccordion();
    component.readOnly = true;
    expect(component.readOnly).toBe(true);
  });

  it('sets animationDuration property', () => {
    const component = new EonAccordion();
    component.animationDuration = 999;
    expect(component.animationDuration).toBe(999);
  });

});
