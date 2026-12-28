import { describe, expect, it } from 'vitest';
import { EonCalendar } from './calendar';

describe('EonCalendar', () => {
  it('has default values', () => {
    const component = new EonCalendar();
    expect(component.name).toBe('');
    expect(component.required).toBe(false);
    expect(component.invalid).toBe(false);
    expect(component.errorText).toBe('');
    expect(component.value).toBe('');
    expect(component.showWeekNumbers).toBe(false);
    expect(component.showTodayButton).toBe(false);
    expect(component.todayText).toBe('Today');
    expect(component.min).toBe('');
    expect(component.max).toBe('');
    expect(component.disabled).toBe(false);
    expect(component.firstDayOfWeek).toBe(0);
    expect(component.selectWeekOnClick).toBe(false);
    expect(component.disabledDates).toBe('');
  });

  it('sets name property', () => {
    const component = new EonCalendar();
    component.name = 'test-value';
    expect(component.name).toBe('test-value');
  });

  it('sets required property', () => {
    const component = new EonCalendar();
    component.required = true;
    expect(component.required).toBe(true);
  });

  it('sets invalid property', () => {
    const component = new EonCalendar();
    component.invalid = true;
    expect(component.invalid).toBe(true);
  });

  it('sets errorText property', () => {
    const component = new EonCalendar();
    component.errorText = 'test-value';
    expect(component.errorText).toBe('test-value');
  });

  it('sets value property', () => {
    const component = new EonCalendar();
    component.value = 'test-value';
    expect(component.value).toBe('test-value');
  });

  it('sets showWeekNumbers property', () => {
    const component = new EonCalendar();
    component.showWeekNumbers = true;
    expect(component.showWeekNumbers).toBe(true);
  });

  it('sets showTodayButton property', () => {
    const component = new EonCalendar();
    component.showTodayButton = true;
    expect(component.showTodayButton).toBe(true);
  });

  it('sets todayText property', () => {
    const component = new EonCalendar();
    component.todayText = 'test-value';
    expect(component.todayText).toBe('test-value');
  });

  it('sets min property', () => {
    const component = new EonCalendar();
    component.min = 'test-value';
    expect(component.min).toBe('test-value');
  });

  it('sets max property', () => {
    const component = new EonCalendar();
    component.max = 'test-value';
    expect(component.max).toBe('test-value');
  });

  it('sets disabled property', () => {
    const component = new EonCalendar();
    component.disabled = true;
    expect(component.disabled).toBe(true);
  });

  it('sets firstDayOfWeek property', () => {
    const component = new EonCalendar();
    component.firstDayOfWeek = 999;
    expect(component.firstDayOfWeek).toBe(999);
  });

  it('sets selectWeekOnClick property', () => {
    const component = new EonCalendar();
    component.selectWeekOnClick = true;
    expect(component.selectWeekOnClick).toBe(true);
  });

  it('sets disabledDates property', () => {
    const component = new EonCalendar();
    component.disabledDates = 'test-value';
    expect(component.disabledDates).toBe('test-value');
  });

});
