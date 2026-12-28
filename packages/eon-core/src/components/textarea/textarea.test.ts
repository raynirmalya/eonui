import { describe, expect, it } from 'vitest';
import { EonTextarea } from './textarea';

describe('EonTextarea', () => {
  it('has default values', () => {
    const component = new EonTextarea();
    expect(component.name).toBe('');
    expect(component.label).toBe('');
    expect(component.value).toBe('');
    expect(component.placeholder).toBe('');
    expect(component.rows).toBe(4);
    expect(component.helpText).toBe('');
    expect(component.errorText).toBe('');
    expect(component.disabled).toBe(false);
    expect(component.readOnly).toBe(false);
    expect(component.required).toBe(false);
    expect(component.invalid).toBe(false);
    expect(component.maxRows).toBe(0);
    expect(component.autoResize).toBe(false);
    expect(component.showCount).toBe(false);
  });

  it('sets name property', () => {
    const component = new EonTextarea();
    component.name = 'test-value';
    expect(component.name).toBe('test-value');
  });

  it('sets label property', () => {
    const component = new EonTextarea();
    component.label = 'test-value';
    expect(component.label).toBe('test-value');
  });

  it('sets value property', () => {
    const component = new EonTextarea();
    component.value = 'test-value';
    expect(component.value).toBe('test-value');
  });

  it('sets placeholder property', () => {
    const component = new EonTextarea();
    component.placeholder = 'test-value';
    expect(component.placeholder).toBe('test-value');
  });

  it('sets rows property', () => {
    const component = new EonTextarea();
    component.rows = 999;
    expect(component.rows).toBe(999);
  });

  it('sets helpText property', () => {
    const component = new EonTextarea();
    component.helpText = 'test-value';
    expect(component.helpText).toBe('test-value');
  });

  it('sets errorText property', () => {
    const component = new EonTextarea();
    component.errorText = 'test-value';
    expect(component.errorText).toBe('test-value');
  });

  it('sets disabled property', () => {
    const component = new EonTextarea();
    component.disabled = true;
    expect(component.disabled).toBe(true);
  });

  it('sets readOnly property', () => {
    const component = new EonTextarea();
    component.readOnly = true;
    expect(component.readOnly).toBe(true);
  });

  it('sets required property', () => {
    const component = new EonTextarea();
    component.required = true;
    expect(component.required).toBe(true);
  });

  it('sets invalid property', () => {
    const component = new EonTextarea();
    component.invalid = true;
    expect(component.invalid).toBe(true);
  });

  it('sets maxRows property', () => {
    const component = new EonTextarea();
    component.maxRows = 999;
    expect(component.maxRows).toBe(999);
  });

  it('sets autoResize property', () => {
    const component = new EonTextarea();
    component.autoResize = true;
    expect(component.autoResize).toBe(true);
  });

  it('sets showCount property', () => {
    const component = new EonTextarea();
    component.showCount = true;
    expect(component.showCount).toBe(true);
  });

});
