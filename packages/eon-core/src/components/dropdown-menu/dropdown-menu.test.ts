import { describe, expect, it } from 'vitest';
import { EonDropdownMenu } from './dropdown-menu';

describe('EonDropdownMenu', () => {
  it('has default values', () => {
    const component = new EonDropdownMenu();
    expect(component.label).toBe('Open menu');
    expect(component.items).toBe('');
    expect(component.open).toBe(false);
    expect(component.value).toBe('');
    expect(component.closeOnOutsideClick).toBe(true);
    expect(component.noDataText).toBe('No actions available');
    expect(component.showSelection).toBe(false);
    expect(component.renderInViewport).toBe(false);
  });

  it('sets label property', () => {
    const component = new EonDropdownMenu();
    component.label = 'test-value';
    expect(component.label).toBe('test-value');
  });

  it('sets items property', () => {
    const component = new EonDropdownMenu();
    component.items = 'test-value';
    expect(component.items).toBe('test-value');
  });

  it('sets open property', () => {
    const component = new EonDropdownMenu();
    component.open = true;
    expect(component.open).toBe(true);
  });

  it('sets value property', () => {
    const component = new EonDropdownMenu();
    component.value = 'test-value';
    expect(component.value).toBe('test-value');
  });

  it('sets closeOnOutsideClick property', () => {
    const component = new EonDropdownMenu();
    component.closeOnOutsideClick = true;
    expect(component.closeOnOutsideClick).toBe(true);
  });

  it('sets noDataText property', () => {
    const component = new EonDropdownMenu();
    component.noDataText = 'test-value';
    expect(component.noDataText).toBe('test-value');
  });

  it('sets showSelection property', () => {
    const component = new EonDropdownMenu();
    component.showSelection = true;
    expect(component.showSelection).toBe(true);
  });

  it('sets renderInViewport property', () => {
    const component = new EonDropdownMenu();
    component.renderInViewport = true;
    expect(component.renderInViewport).toBe(true);
  });

});
