import { describe, expect, it } from 'vitest';
import { EonUnitInput } from './unit-input';

describe('EonUnitInput', () => {
  it('should have default values', () => {
    const input = new EonUnitInput();
    expect(input.name).toBe('');
    expect(input.label).toBe('');
    expect(input.placeholder).toBe('');
    expect(input.value).toBe(0);
    expect(input.disabled).toBe(false);
    expect(input.readOnly).toBe(false);
    expect(input.required).toBe(false);
    expect(input.invalid).toBe(false);
    expect(input.helpText).toBe('');
    expect(input.errorText).toBe('');
    expect(input.ariaLabel).toBe('');
    expect(input.unit).toBe('');
    expect(input.min).toBe(0);
    expect(input.max).toBe(100);
    expect(input.step).toBe(1);
    expect(input.showUnit).toBe(true);
    expect(input.showButtons).toBe(true);
  });

  it('should set name', () => {
    const input = new EonUnitInput();
    input.name = 'quantity';
    expect(input.name).toBe('quantity');
  });

  it('should set label', () => {
    const input = new EonUnitInput();
    input.label = 'Quantity';
    expect(input.label).toBe('Quantity');
  });

  it('should set placeholder', () => {
    const input = new EonUnitInput();
    input.placeholder = 'Enter value';
    expect(input.placeholder).toBe('Enter value');
  });

  it('should set value', () => {
    const input = new EonUnitInput();
    input.value = 50;
    expect(input.value).toBe(50);
  });

  it('should be disabled', () => {
    const input = new EonUnitInput();
    input.disabled = true;
    expect(input.disabled).toBe(true);
  });

  it('should be read-only', () => {
    const input = new EonUnitInput();
    input.readOnly = true;
    expect(input.readOnly).toBe(true);
  });

  it('should be required', () => {
    const input = new EonUnitInput();
    input.required = true;
    expect(input.required).toBe(true);
  });

  it('should be invalid', () => {
    const input = new EonUnitInput();
    input.invalid = true;
    expect(input.invalid).toBe(true);
  });

  it('should render with helpText', () => {
    const input = new EonUnitInput();
    input.helpText = 'Enter a numeric value';
    expect(input.helpText).toBe('Enter a numeric value');
  });

  it('should render with errorText', () => {
    const input = new EonUnitInput();
    input.errorText = 'Please enter a valid value';
    expect(input.errorText).toBe('Please enter a valid value');
  });

  it('should set ariaLabel', () => {
    const input = new EonUnitInput();
    input.ariaLabel = 'Unit input';
    expect(input.ariaLabel).toBe('Unit input');
  });

  it('should set unit', () => {
    const input = new EonUnitInput();
    input.unit = 'kg';
    expect(input.unit).toBe('kg');
  });

  it('should set min', () => {
    const input = new EonUnitInput();
    input.min = 10;
    expect(input.min).toBe(10);
  });

  it('should set max', () => {
    const input = new EonUnitInput();
    input.max = 200;
    expect(input.max).toBe(200);
  });

  it('should set step', () => {
    const input = new EonUnitInput();
    input.step = 5;
    expect(input.step).toBe(5);
  });

  it('should show unit', () => {
    const input = new EonUnitInput();
    input.showUnit = false;
    expect(input.showUnit).toBe(false);
  });

  it('should show buttons', () => {
    const input = new EonUnitInput();
    input.showButtons = false;
    expect(input.showButtons).toBe(false);
  });
});
