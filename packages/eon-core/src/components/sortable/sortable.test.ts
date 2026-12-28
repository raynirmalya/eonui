import { describe, expect, it } from 'vitest';
import { EonSortable } from './sortable';

describe('EonSortable', () => {
  it('has default values', () => {
    const component = new EonSortable();
    expect(component.items).toBe('Not Started/Report on the State of Engineering Dept|Bart Armaz|success; Not Started/Staff Productivity Report|Brett Wade|success; Need Assistance/Update Employee Files with New NDA|Greta Sims|success; Need Assistance/Sign Updated NDA|Ed Holmes|warning; In Progress/Health Insurance|Samantha Bright|warning; In Progress/NDA|Greta Sims|warning; Deferred/New HDMI Spec|Bart Armaz|success; Deferred/Refund Request|Ed Holmes|danger');
    expect(component.disabled).toBe(false);
    expect(component.columns).toBe('');
    expect(component.emptyColumnText).toBe('Drop cards here');
    expect(component.showMeta).toBe(true);
    expect(component.showCounts).toBe(true);
    expect(component.compact).toBe(false);
    expect(component.ariaLabel).toBe('Sortable board');
  });

  it('sets items property', () => {
    const component = new EonSortable();
    component.items = 'test-value';
    expect(component.items).toBe('test-value');
  });

  it('sets disabled property', () => {
    const component = new EonSortable();
    component.disabled = true;
    expect(component.disabled).toBe(true);
  });

  it('sets columns property', () => {
    const component = new EonSortable();
    component.columns = 'test-value';
    expect(component.columns).toBe('test-value');
  });

  it('sets emptyColumnText property', () => {
    const component = new EonSortable();
    component.emptyColumnText = 'test-value';
    expect(component.emptyColumnText).toBe('test-value');
  });

  it('sets showMeta property', () => {
    const component = new EonSortable();
    component.showMeta = true;
    expect(component.showMeta).toBe(true);
  });

  it('sets showCounts property', () => {
    const component = new EonSortable();
    component.showCounts = true;
    expect(component.showCounts).toBe(true);
  });

  it('sets compact property', () => {
    const component = new EonSortable();
    component.compact = true;
    expect(component.compact).toBe(true);
  });

  it('sets ariaLabel property', () => {
    const component = new EonSortable();
    component.ariaLabel = 'test-value';
    expect(component.ariaLabel).toBe('test-value');
  });
});
