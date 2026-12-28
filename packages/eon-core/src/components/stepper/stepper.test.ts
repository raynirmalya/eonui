import { describe, expect, it } from 'vitest';
import { EonStepper } from './stepper';

describe('EonStepper', () => {
  it('has default values', () => {
    const component = new EonStepper();
    expect(component.items).toBe('');
    expect(component.current).toBe(0);
    expect(component.linear).toBe(false);
    expect(component.disabled).toBe(false);
    expect(component.readOnly).toBe(false);
    expect(component.selectOnFocus).toBe(false);
    expect(component.showConnectors).toBe(true);
    expect(component.completed).toBe('');
    expect(component.invalidSteps).toBe('');
    expect(component.disabledSteps).toBe('');
    expect(component.ariaLabel).toBe('Stepper');
  });

  it('sets items property', () => {
    const component = new EonStepper();
    component.items = 'test-value';
    expect(component.items).toBe('test-value');
  });

  it('sets current property', () => {
    const component = new EonStepper();
    component.current = 999;
    expect(component.current).toBe(999);
  });

  it('sets linear property', () => {
    const component = new EonStepper();
    component.linear = true;
    expect(component.linear).toBe(true);
  });

  it('sets disabled property', () => {
    const component = new EonStepper();
    component.disabled = true;
    expect(component.disabled).toBe(true);
  });

  it('sets readOnly property', () => {
    const component = new EonStepper();
    component.readOnly = true;
    expect(component.readOnly).toBe(true);
  });

  it('sets selectOnFocus property', () => {
    const component = new EonStepper();
    component.selectOnFocus = true;
    expect(component.selectOnFocus).toBe(true);
  });

  it('sets showConnectors property', () => {
    const component = new EonStepper();
    component.showConnectors = true;
    expect(component.showConnectors).toBe(true);
  });

  it('sets completed property', () => {
    const component = new EonStepper();
    component.completed = 'test-value';
    expect(component.completed).toBe('test-value');
  });

  it('sets invalidSteps property', () => {
    const component = new EonStepper();
    component.invalidSteps = 'test-value';
    expect(component.invalidSteps).toBe('test-value');
  });

  it('sets disabledSteps property', () => {
    const component = new EonStepper();
    component.disabledSteps = 'test-value';
    expect(component.disabledSteps).toBe('test-value');
  });

  it('sets ariaLabel property', () => {
    const component = new EonStepper();
    component.ariaLabel = 'test-value';
    expect(component.ariaLabel).toBe('test-value');
  });

});
