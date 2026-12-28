import { describe, expect, it } from 'vitest';
import { EonScrollView } from './scroll-view';

describe('EonScrollView', () => {
  it('has default values', () => {
    const component = new EonScrollView();
    expect(component.height).toBe('18rem');
    expect(component.scrollByContent).toBe(true);
    expect(component.scrollByThumb).toBe(true);
    expect(component.reachOffset).toBe(32);
    expect(component.showShadows).toBe(true);
    expect(component.topStatusText).toBe('Scroll for more');
    expect(component.bottomStatusText).toBe('Reached the end of the content');
    expect(component.showRefreshButton).toBe(false);
    expect(component.refreshLabel).toBe('Refresh');
    expect(component.refreshing).toBe(false);
  });

  it('sets height property', () => {
    const component = new EonScrollView();
    component.height = 'test-value';
    expect(component.height).toBe('test-value');
  });

  it('sets scrollByContent property', () => {
    const component = new EonScrollView();
    component.scrollByContent = true;
    expect(component.scrollByContent).toBe(true);
  });

  it('sets scrollByThumb property', () => {
    const component = new EonScrollView();
    component.scrollByThumb = true;
    expect(component.scrollByThumb).toBe(true);
  });

  it('sets reachOffset property', () => {
    const component = new EonScrollView();
    component.reachOffset = 999;
    expect(component.reachOffset).toBe(999);
  });

  it('sets showShadows property', () => {
    const component = new EonScrollView();
    component.showShadows = true;
    expect(component.showShadows).toBe(true);
  });

  it('sets topStatusText property', () => {
    const component = new EonScrollView();
    component.topStatusText = 'test-value';
    expect(component.topStatusText).toBe('test-value');
  });

  it('sets bottomStatusText property', () => {
    const component = new EonScrollView();
    component.bottomStatusText = 'test-value';
    expect(component.bottomStatusText).toBe('test-value');
  });

  it('sets showRefreshButton property', () => {
    const component = new EonScrollView();
    component.showRefreshButton = true;
    expect(component.showRefreshButton).toBe(true);
  });

  it('sets refreshLabel property', () => {
    const component = new EonScrollView();
    component.refreshLabel = 'test-value';
    expect(component.refreshLabel).toBe('test-value');
  });

  it('sets refreshing property', () => {
    const component = new EonScrollView();
    component.refreshing = true;
    expect(component.refreshing).toBe(true);
  });

});
