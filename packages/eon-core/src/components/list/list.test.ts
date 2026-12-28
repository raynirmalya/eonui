import { describe, expect, it } from 'vitest';
import { EonList } from './list';

describe('EonList', () => {
  it('has default values', () => {
    const component = new EonList();
    expect(component.ordered).toBe(false);
    expect(component.items).toBe('');
    expect(component.searchEnabled).toBe(false);
    expect(component.searchPlaceholder).toBe('Search list');
    expect(component.showSelectionControls).toBe(false);
    expect(component.showToolbar).toBe(false);
    expect(component.showSelectAll).toBe(false);
    expect(component.showStatus).toBe(false);
    expect(component.selectAllText).toBe('Select all');
    expect(component.clearSelectionText).toBe('Clear');
    expect(component.ariaLabel).toBe('List');
    expect(component.selected).toBe('');
    expect(component.height).toBe('');
    expect(component.emptyStateText).toBe('No items match this view.');
  });

  it('sets ordered property', () => {
    const component = new EonList();
    component.ordered = true;
    expect(component.ordered).toBe(true);
  });

  it('sets items property', () => {
    const component = new EonList();
    component.items = 'test-value';
    expect(component.items).toBe('test-value');
  });

  it('sets searchEnabled property', () => {
    const component = new EonList();
    component.searchEnabled = true;
    expect(component.searchEnabled).toBe(true);
  });

  it('sets searchPlaceholder property', () => {
    const component = new EonList();
    component.searchPlaceholder = 'test-value';
    expect(component.searchPlaceholder).toBe('test-value');
  });

  it('sets showSelectionControls property', () => {
    const component = new EonList();
    component.showSelectionControls = true;
    expect(component.showSelectionControls).toBe(true);
  });

  it('sets showToolbar property', () => {
    const component = new EonList();
    component.showToolbar = true;
    expect(component.showToolbar).toBe(true);
  });

  it('sets showSelectAll property', () => {
    const component = new EonList();
    component.showSelectAll = true;
    expect(component.showSelectAll).toBe(true);
  });

  it('sets showStatus property', () => {
    const component = new EonList();
    component.showStatus = true;
    expect(component.showStatus).toBe(true);
  });

  it('sets selectAllText property', () => {
    const component = new EonList();
    component.selectAllText = 'test-value';
    expect(component.selectAllText).toBe('test-value');
  });

  it('sets clearSelectionText property', () => {
    const component = new EonList();
    component.clearSelectionText = 'test-value';
    expect(component.clearSelectionText).toBe('test-value');
  });

  it('sets ariaLabel property', () => {
    const component = new EonList();
    component.ariaLabel = 'test-value';
    expect(component.ariaLabel).toBe('test-value');
  });

  it('sets selected property', () => {
    const component = new EonList();
    component.selected = 'test-value';
    expect(component.selected).toBe('test-value');
  });

  it('sets height property', () => {
    const component = new EonList();
    component.height = 'test-value';
    expect(component.height).toBe('test-value');
  });

  it('sets emptyStateText property', () => {
    const component = new EonList();
    component.emptyStateText = 'test-value';
    expect(component.emptyStateText).toBe('test-value');
  });

});
