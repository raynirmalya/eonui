import { describe, expect, it } from 'vitest';
import { EonFloatingActionButton } from './floating-action-button';

describe('EonFloatingActionButton', () => {
  it('has default values', () => {
    const component = new EonFloatingActionButton();
    expect(component.open).toBe(false);
    expect(component.label).toBe('Add');
    expect(component.icon).toBe('+');
    expect(component.items).toBe('');
    expect(component.disabled).toBe(false);
    expect(component.extended).toBe(false);
    expect(component.ariaDescription).toBe('');
    expect(component.closeOnSelect).toBe(true);
    expect(component.showDescriptions).toBe(true);
  });

  it('sets open property', () => {
    const component = new EonFloatingActionButton();
    component.open = true;
    expect(component.open).toBe(true);
  });

  it('sets label property', () => {
    const component = new EonFloatingActionButton();
    component.label = 'test-value';
    expect(component.label).toBe('test-value');
  });

  it('sets icon property', () => {
    const component = new EonFloatingActionButton();
    component.icon = 'test-value';
    expect(component.icon).toBe('test-value');
  });

  it('sets items property', () => {
    const component = new EonFloatingActionButton();
    component.items = 'test-value';
    expect(component.items).toBe('test-value');
  });

  it('sets disabled property', () => {
    const component = new EonFloatingActionButton();
    component.disabled = true;
    expect(component.disabled).toBe(true);
  });

  it('sets extended property', () => {
    const component = new EonFloatingActionButton();
    component.extended = true;
    expect(component.extended).toBe(true);
  });

  it('sets ariaDescription property', () => {
    const component = new EonFloatingActionButton();
    component.ariaDescription = 'test-value';
    expect(component.ariaDescription).toBe('test-value');
  });

  it('sets closeOnSelect property', () => {
    const component = new EonFloatingActionButton();
    component.closeOnSelect = true;
    expect(component.closeOnSelect).toBe(true);
  });

  it('sets showDescriptions property', () => {
    const component = new EonFloatingActionButton();
    component.showDescriptions = true;
    expect(component.showDescriptions).toBe(true);
  });

});
