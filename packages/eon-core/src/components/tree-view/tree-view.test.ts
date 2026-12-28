import { describe, expect, it } from 'vitest';
import { EonTreeView } from './tree-view';

describe('EonTreeView', () => {
  it('has default values', () => {
    const component = new EonTreeView();
    expect(component.items).toBe('');
    expect(component.searchEnabled).toBe(false);
    expect(component.selectNodesRecursive).toBe(false);
    expect(component.selectByClick).toBe(true);
    expect(component.searchPlaceholder).toBe('Search tree');
    expect(component.emptyStateText).toBe('No matching nodes.');
    expect(component.showToolbar).toBe(false);
    expect(component.showStatus).toBe(false);
    expect(component.showSelectAll).toBe(false);
    expect(component.expandAllLabel).toBe('Expand all');
    expect(component.collapseAllLabel).toBe('Collapse all');
    expect(component.selectAllText).toBe('Select visible');
    expect(component.clearSelectionText).toBe('Clear');
    expect(component.ariaLabel).toBe('Tree view');
    expect(component.selected).toBe('');
  });

  it('sets items property', () => {
    const component = new EonTreeView();
    component.items = 'test-value';
    expect(component.items).toBe('test-value');
  });

  it('sets searchEnabled property', () => {
    const component = new EonTreeView();
    component.searchEnabled = true;
    expect(component.searchEnabled).toBe(true);
  });

  it('sets selectNodesRecursive property', () => {
    const component = new EonTreeView();
    component.selectNodesRecursive = true;
    expect(component.selectNodesRecursive).toBe(true);
  });

  it('sets selectByClick property', () => {
    const component = new EonTreeView();
    component.selectByClick = true;
    expect(component.selectByClick).toBe(true);
  });

  it('sets searchPlaceholder property', () => {
    const component = new EonTreeView();
    component.searchPlaceholder = 'test-value';
    expect(component.searchPlaceholder).toBe('test-value');
  });

  it('sets emptyStateText property', () => {
    const component = new EonTreeView();
    component.emptyStateText = 'test-value';
    expect(component.emptyStateText).toBe('test-value');
  });

  it('sets showToolbar property', () => {
    const component = new EonTreeView();
    component.showToolbar = true;
    expect(component.showToolbar).toBe(true);
  });

  it('sets showStatus property', () => {
    const component = new EonTreeView();
    component.showStatus = true;
    expect(component.showStatus).toBe(true);
  });

  it('sets showSelectAll property', () => {
    const component = new EonTreeView();
    component.showSelectAll = true;
    expect(component.showSelectAll).toBe(true);
  });

  it('sets expandAllLabel property', () => {
    const component = new EonTreeView();
    component.expandAllLabel = 'test-value';
    expect(component.expandAllLabel).toBe('test-value');
  });

  it('sets collapseAllLabel property', () => {
    const component = new EonTreeView();
    component.collapseAllLabel = 'test-value';
    expect(component.collapseAllLabel).toBe('test-value');
  });

  it('sets selectAllText property', () => {
    const component = new EonTreeView();
    component.selectAllText = 'test-value';
    expect(component.selectAllText).toBe('test-value');
  });

  it('sets clearSelectionText property', () => {
    const component = new EonTreeView();
    component.clearSelectionText = 'test-value';
    expect(component.clearSelectionText).toBe('test-value');
  });

  it('sets ariaLabel property', () => {
    const component = new EonTreeView();
    component.ariaLabel = 'test-value';
    expect(component.ariaLabel).toBe('test-value');
  });

  it('sets selected property', () => {
    const component = new EonTreeView();
    component.selected = 'test-value';
    expect(component.selected).toBe('test-value');
  });

});
