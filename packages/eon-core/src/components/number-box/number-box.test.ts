import { describe, expect, it } from 'vitest';
import { EonNumberBox } from './number-box';

describe('EonNumberBox', () => {
  it('has default values', () => {
    const component = new EonNumberBox();
    expect(component.name).toBe('');
    expect(component.required).toBe(false);
    expect(component.label).toBe('');
    expect(component.min).toBe(Number.NEGATIVE_INFINITY);
    expect(component.max).toBe(Number.POSITIVE_INFINITY);
    expect(component.step).toBe(1);
    expect(component.disabled).toBe(false);
    expect(component.readOnly).toBe(false);
    expect(component.invalid).toBe(false);
    expect(component.helpText).toBe('');
    expect(component.errorText).toBe('');
    expect(component.showSpinButtons).toBe(true);
    expect(component.showClearButton).toBe(false);
    expect(component.placeholder).toBe('');
    expect(component.locale).toBe('en-US');
    expect(component.currency).toBe('USD');
    expect(component.unit).toBe('');
    expect(component.fractionDigits).toBe(-1);
  });

  it('sets name property', () => {
    const component = new EonNumberBox();
    component.name = 'test-value';
    expect(component.name).toBe('test-value');
  });

  it('sets required property', () => {
    const component = new EonNumberBox();
    component.required = true;
    expect(component.required).toBe(true);
  });

  it('sets label property', () => {
    const component = new EonNumberBox();
    component.label = 'test-value';
    expect(component.label).toBe('test-value');
  });

  it('sets min property', () => {
    const component = new EonNumberBox();
    component.min = 999;
    expect(component.min).toBe(999);
  });

  it('sets max property', () => {
    const component = new EonNumberBox();
    component.max = 999;
    expect(component.max).toBe(999);
  });

  it('sets step property', () => {
    const component = new EonNumberBox();
    component.step = 999;
    expect(component.step).toBe(999);
  });

  it('sets disabled property', () => {
    const component = new EonNumberBox();
    component.disabled = true;
    expect(component.disabled).toBe(true);
  });

  it('sets readOnly property', () => {
    const component = new EonNumberBox();
    component.readOnly = true;
    expect(component.readOnly).toBe(true);
  });

  it('sets invalid property', () => {
    const component = new EonNumberBox();
    component.invalid = true;
    expect(component.invalid).toBe(true);
  });

  it('sets helpText property', () => {
    const component = new EonNumberBox();
    component.helpText = 'test-value';
    expect(component.helpText).toBe('test-value');
  });

  it('sets errorText property', () => {
    const component = new EonNumberBox();
    component.errorText = 'test-value';
    expect(component.errorText).toBe('test-value');
  });

  it('sets showSpinButtons property', () => {
    const component = new EonNumberBox();
    component.showSpinButtons = true;
    expect(component.showSpinButtons).toBe(true);
  });

  it('sets showClearButton property', () => {
    const component = new EonNumberBox();
    component.showClearButton = true;
    expect(component.showClearButton).toBe(true);
  });

  it('sets placeholder property', () => {
    const component = new EonNumberBox();
    component.placeholder = 'test-value';
    expect(component.placeholder).toBe('test-value');
  });

  it('sets locale property', () => {
    const component = new EonNumberBox();
    component.locale = 'test-value';
    expect(component.locale).toBe('test-value');
  });

  it('sets currency property', () => {
    const component = new EonNumberBox();
    component.currency = 'test-value';
    expect(component.currency).toBe('test-value');
  });

  it('sets unit property', () => {
    const component = new EonNumberBox();
    component.unit = 'test-value';
    expect(component.unit).toBe('test-value');
  });

  it('sets fractionDigits property', () => {
    const component = new EonNumberBox();
    component.fractionDigits = 999;
    expect(component.fractionDigits).toBe(999);
  });

});
