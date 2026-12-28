import { describe, expect, it } from 'vitest';
import { EonDropDownButton } from './drop-down-button';

describe('EonDropDownButton', () => {
  it('has default values', () => {
    const component = new EonDropDownButton();
    expect(component.label).toBe('Action');
    expect(component.items).toBe('');
    expect(component.icon).toBe('');
    expect(component.disabled).toBe(false);
    expect(component.splitButton).toBe(false);
    expect(component.showDescriptions).toBe(true);
    expect(component.showSelectionIndicator).toBe(true);
    expect(component.showArrowIcon).toBe(true);
    expect(component.closeOnSelect).toBe(true);
    expect(component.value).toBe('');
    expect(component.ariaLabel).toBe('Drop-down button');
  });

  it('sets label property', () => {
    const component = new EonDropDownButton();
    component.label = 'test-value';
    expect(component.label).toBe('test-value');
  });

  it('sets items property', () => {
    const component = new EonDropDownButton();
    component.items = 'test-value';
    expect(component.items).toBe('test-value');
  });

  it('sets icon property', () => {
    const component = new EonDropDownButton();
    component.icon = 'test-value';
    expect(component.icon).toBe('test-value');
  });

  it('sets disabled property', () => {
    const component = new EonDropDownButton();
    component.disabled = true;
    expect(component.disabled).toBe(true);
  });

  it('sets splitButton property', () => {
    const component = new EonDropDownButton();
    component.splitButton = true;
    expect(component.splitButton).toBe(true);
  });

  it('sets showDescriptions property', () => {
    const component = new EonDropDownButton();
    component.showDescriptions = true;
    expect(component.showDescriptions).toBe(true);
  });

  it('sets showSelectionIndicator property', () => {
    const component = new EonDropDownButton();
    component.showSelectionIndicator = true;
    expect(component.showSelectionIndicator).toBe(true);
  });

  it('sets showArrowIcon property', () => {
    const component = new EonDropDownButton();
    component.showArrowIcon = true;
    expect(component.showArrowIcon).toBe(true);
  });

  it('sets closeOnSelect property', () => {
    const component = new EonDropDownButton();
    component.closeOnSelect = true;
    expect(component.closeOnSelect).toBe(true);
  });

  it('sets value property', () => {
    const component = new EonDropDownButton();
    component.value = 'test-value';
    expect(component.value).toBe('test-value');
  });

  it('sets ariaLabel property', () => {
    const component = new EonDropDownButton();
    component.ariaLabel = 'test-value';
    expect(component.ariaLabel).toBe('test-value');
  });

});
