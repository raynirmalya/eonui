import { describe, expect, it } from 'vitest';
import { EonTabPanel } from './tab-panel';

describe('EonTabPanel', () => {
  it('has default values', () => {
    const component = new EonTabPanel();
    expect(component.items).toBe('');
    expect(component.current).toBe(0);
    expect(component.disabled).toBe(false);
    expect(component.readOnly).toBe(false);
    expect(component.disabledTabs).toBe('');
    expect(component.badges).toBe('');
    expect(component.showTaskMeta).toBe(true);
    expect(component.showNavButtons).toBe(false);
    expect(component.loop).toBe(false);
    expect(component.fullWidth).toBe(false);
    expect(component.height).toBe('');
    expect(component.ariaLabel).toBe('Tab panel');
  });

  it('sets items property', () => {
    const component = new EonTabPanel();
    component.items = 'test-value';
    expect(component.items).toBe('test-value');
  });

  it('sets current property', () => {
    const component = new EonTabPanel();
    component.current = 999;
    expect(component.current).toBe(999);
  });

  it('sets disabled property', () => {
    const component = new EonTabPanel();
    component.disabled = true;
    expect(component.disabled).toBe(true);
  });

  it('sets readOnly property', () => {
    const component = new EonTabPanel();
    component.readOnly = true;
    expect(component.readOnly).toBe(true);
  });

  it('sets disabledTabs property', () => {
    const component = new EonTabPanel();
    component.disabledTabs = 'test-value';
    expect(component.disabledTabs).toBe('test-value');
  });

  it('sets badges property', () => {
    const component = new EonTabPanel();
    component.badges = 'test-value';
    expect(component.badges).toBe('test-value');
  });

  it('sets showTaskMeta property', () => {
    const component = new EonTabPanel();
    component.showTaskMeta = true;
    expect(component.showTaskMeta).toBe(true);
  });

  it('sets showNavButtons property', () => {
    const component = new EonTabPanel();
    component.showNavButtons = true;
    expect(component.showNavButtons).toBe(true);
  });

  it('sets loop property', () => {
    const component = new EonTabPanel();
    component.loop = true;
    expect(component.loop).toBe(true);
  });

  it('sets fullWidth property', () => {
    const component = new EonTabPanel();
    component.fullWidth = true;
    expect(component.fullWidth).toBe(true);
  });

  it('sets height property', () => {
    const component = new EonTabPanel();
    component.height = 'test-value';
    expect(component.height).toBe('test-value');
  });

  it('sets ariaLabel property', () => {
    const component = new EonTabPanel();
    component.ariaLabel = 'test-value';
    expect(component.ariaLabel).toBe('test-value');
  });

});
