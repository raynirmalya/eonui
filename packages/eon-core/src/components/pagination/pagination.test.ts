import { describe, expect, it } from 'vitest';
import { EonPagination } from './pagination';

describe('EonPagination', () => {
  it('has default values', () => {
    const component = new EonPagination();
    expect(component.page).toBe(1);
    expect(component.total).toBe(1);
    expect(component.disabled).toBe(false);
  });

  it('sets page property', () => {
    const component = new EonPagination();
    component.page = 999;
    expect(component.page).toBe(999);
  });

  it('sets total property', () => {
    const component = new EonPagination();
    component.total = 999;
    expect(component.total).toBe(999);
  });

  it('sets disabled property', () => {
    const component = new EonPagination();
    component.disabled = true;
    expect(component.disabled).toBe(true);
  });

});
