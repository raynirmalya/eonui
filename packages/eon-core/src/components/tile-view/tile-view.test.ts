import { describe, expect, it } from 'vitest';
import { EonTileView } from './tile-view';

describe('EonTileView', () => {
  it('has default values', () => {
    const component = new EonTileView();
    expect(component.items).toBe('Hamburg Suites|$299 per night|#dbeafe,#60a5fa|2x2; Forest Retreat|Boardroom and wellness wing|#dcfce7,#22c55e|1x2; City Loft|Skyline meeting room|#ede9fe,#8b5cf6|1x1; Harbour Villa|Waterfront residence|#fef3c7,#f59e0b|1x1; Studio Nine|Production floor|#fee2e2,#ef4444|1x1; North Campus|Innovation lab|#e0f2fe,#38bdf8|2x1');
    expect(component.direction).toBe('horizontal');
    expect(component.baseItemWidth).toBe('9rem');
    expect(component.baseItemHeight).toBe('7rem');
    expect(component.gap).toBe('0.9rem');
    expect(component.value).toBe('');
    expect(component.ariaLabel).toBe('Tile view');
    expect(component.readOnly).toBe(false);
    expect(component.showSelectionIndicator).toBe(true);
    expect(component.showSubtitles).toBe(true);
  });

  it('sets items property', () => {
    const component = new EonTileView();
    component.items = 'test-value';
    expect(component.items).toBe('test-value');
  });

  it('sets direction property', () => {
    const component = new EonTileView();
    component.direction = 'vertical';
    expect(component.direction).toBe('vertical');
  });

  it('sets baseItemWidth property', () => {
    const component = new EonTileView();
    component.baseItemWidth = 'test-value';
    expect(component.baseItemWidth).toBe('test-value');
  });

  it('sets baseItemHeight property', () => {
    const component = new EonTileView();
    component.baseItemHeight = 'test-value';
    expect(component.baseItemHeight).toBe('test-value');
  });

  it('sets gap property', () => {
    const component = new EonTileView();
    component.gap = 'test-value';
    expect(component.gap).toBe('test-value');
  });

  it('sets value property', () => {
    const component = new EonTileView();
    component.value = 'test-value';
    expect(component.value).toBe('test-value');
  });

  it('sets ariaLabel property', () => {
    const component = new EonTileView();
    component.ariaLabel = 'test-value';
    expect(component.ariaLabel).toBe('test-value');
  });

  it('sets readOnly property', () => {
    const component = new EonTileView();
    component.readOnly = true;
    expect(component.readOnly).toBe(true);
  });

  it('sets showSelectionIndicator property', () => {
    const component = new EonTileView();
    component.showSelectionIndicator = true;
    expect(component.showSelectionIndicator).toBe(true);
  });

  it('sets showSubtitles property', () => {
    const component = new EonTileView();
    component.showSubtitles = true;
    expect(component.showSubtitles).toBe(true);
  });
});
