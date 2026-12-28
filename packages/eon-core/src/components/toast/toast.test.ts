import { describe, expect, it } from 'vitest';
import { EonToast } from './toast';

describe('EonToast', () => {
  it('has default values', () => {
    const component = new EonToast();
    expect(component.visible).toBe(true);
    expect(component.heading).toBe('');
    expect(component.duration).toBe(0);
    expect(component.showCloseButton).toBe(false);
    expect(component.showIcon).toBe(true);
    expect(component.icon).toBe('');
    expect(component.showProgressBar).toBe(false);
    expect(component.pauseOnHover).toBe(false);
    expect(component.stackIndex).toBe(0);
    expect(component.dismissLabel).toBe('Close notification');
    expect(component.showTimestamp).toBe(false);
    expect(component.timestamp).toBe('');
  });

  it('sets visible property', () => {
    const component = new EonToast();
    component.visible = true;
    expect(component.visible).toBe(true);
  });

  it('sets heading property', () => {
    const component = new EonToast();
    component.heading = 'test-value';
    expect(component.heading).toBe('test-value');
  });

  it('sets duration property', () => {
    const component = new EonToast();
    component.duration = 999;
    expect(component.duration).toBe(999);
  });

  it('sets showCloseButton property', () => {
    const component = new EonToast();
    component.showCloseButton = true;
    expect(component.showCloseButton).toBe(true);
  });

  it('sets showIcon property', () => {
    const component = new EonToast();
    component.showIcon = true;
    expect(component.showIcon).toBe(true);
  });

  it('sets icon property', () => {
    const component = new EonToast();
    component.icon = 'test-value';
    expect(component.icon).toBe('test-value');
  });

  it('sets showProgressBar property', () => {
    const component = new EonToast();
    component.showProgressBar = true;
    expect(component.showProgressBar).toBe(true);
  });

  it('sets pauseOnHover property', () => {
    const component = new EonToast();
    component.pauseOnHover = true;
    expect(component.pauseOnHover).toBe(true);
  });

  it('sets stackIndex property', () => {
    const component = new EonToast();
    component.stackIndex = 999;
    expect(component.stackIndex).toBe(999);
  });

  it('sets dismissLabel property', () => {
    const component = new EonToast();
    component.dismissLabel = 'test-value';
    expect(component.dismissLabel).toBe('test-value');
  });

  it('sets showTimestamp property', () => {
    const component = new EonToast();
    component.showTimestamp = true;
    expect(component.showTimestamp).toBe(true);
  });

  it('sets timestamp property', () => {
    const component = new EonToast();
    component.timestamp = 'test-value';
    expect(component.timestamp).toBe('test-value');
  });

});
