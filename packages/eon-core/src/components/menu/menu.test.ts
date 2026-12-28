import { describe, expect, it } from 'vitest';
import { EonMenu } from './menu';

describe('EonMenu', () => {
  it('has default values', () => {
    const component = new EonMenu();
    expect(component.items).toBe('');
    expect(component.ariaLabel).toBe('Menu');
    expect(component.showDescriptions).toBe(true);
    expect(component.showSelectionIndicator).toBe(true);
    expect(component.closeOnMouseLeave).toBe(false);
    expect(component.closeOnSelect).toBe(true);
    expect(component.ariaDescription).toBe('');
    expect(component.value).toBe('');
  });

  it('sets items property', () => {
    const component = new EonMenu();
    component.items = 'test-value';
    expect(component.items).toBe('test-value');
  });

  it('sets ariaLabel property', () => {
    const component = new EonMenu();
    component.ariaLabel = 'test-value';
    expect(component.ariaLabel).toBe('test-value');
  });

  it('sets showDescriptions property', () => {
    const component = new EonMenu();
    component.showDescriptions = true;
    expect(component.showDescriptions).toBe(true);
  });

  it('sets showSelectionIndicator property', () => {
    const component = new EonMenu();
    component.showSelectionIndicator = true;
    expect(component.showSelectionIndicator).toBe(true);
  });

  it('sets closeOnMouseLeave property', () => {
    const component = new EonMenu();
    component.closeOnMouseLeave = true;
    expect(component.closeOnMouseLeave).toBe(true);
  });

  it('sets closeOnSelect property', () => {
    const component = new EonMenu();
    component.closeOnSelect = true;
    expect(component.closeOnSelect).toBe(true);
  });

  it('sets ariaDescription property', () => {
    const component = new EonMenu();
    component.ariaDescription = 'test-value';
    expect(component.ariaDescription).toBe('test-value');
  });

  it('sets value property', () => {
    const component = new EonMenu();
    component.value = 'test-value';
    expect(component.value).toBe('test-value');
  });

});
