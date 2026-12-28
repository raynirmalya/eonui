import { describe, expect, it } from 'vitest';
import { EonEmailInput } from './email-input';

describe('EonEmailInput', () => {
  it('should have default values', () => {
    const input = new EonEmailInput();
    expect(input.name).toBe('');
    expect(input.label).toBe('');
    expect(input.placeholder).toBe('');
    expect(input.value).toBe('');
    expect(input.disabled).toBe(false);
    expect(input.readOnly).toBe(false);
    expect(input.required).toBe(false);
    expect(input.invalid).toBe(false);
    expect(input.helpText).toBe('');
    expect(input.errorText).toBe('');
    expect(input.ariaLabel).toBe('');
    expect(input.autocomplete).toBe('email');
    expect(input.pattern).toBe('');
    expect(input.minLength).toBe(0);
    expect(input.maxLength).toBe(0);
    expect(input.size).toBe(0);
  });

  it('should set name', () => {
    const input = new EonEmailInput();
    input.name = 'email';
    expect(input.name).toBe('email');
  });

  it('should set label', () => {
    const input = new EonEmailInput();
    input.label = 'Email Address';
    expect(input.label).toBe('Email Address');
  });

  it('should set placeholder', () => {
    const input = new EonEmailInput();
    input.placeholder = 'name@example.com';
    expect(input.placeholder).toBe('name@example.com');
  });

  it('should set value', () => {
    const input = new EonEmailInput();
    input.value = 'test@example.com';
    expect(input.value).toBe('test@example.com');
  });

  it('should be disabled', () => {
    const input = new EonEmailInput();
    input.disabled = true;
    expect(input.disabled).toBe(true);
  });

  it('should be read-only', () => {
    const input = new EonEmailInput();
    input.readOnly = true;
    expect(input.readOnly).toBe(true);
  });

  it('should be required', () => {
    const input = new EonEmailInput();
    input.required = true;
    expect(input.required).toBe(true);
  });

  it('should be invalid', () => {
    const input = new EonEmailInput();
    input.invalid = true;
    expect(input.invalid).toBe(true);
  });

  it('should render with helpText', () => {
    const input = new EonEmailInput();
    input.helpText = 'Enter your email address';
    expect(input.helpText).toBe('Enter your email address');
  });

  it('should render with errorText', () => {
    const input = new EonEmailInput();
    input.errorText = 'Please enter a valid email';
    expect(input.errorText).toBe('Please enter a valid email');
  });

  it('should set ariaLabel', () => {
    const input = new EonEmailInput();
    input.ariaLabel = 'Email input';
    expect(input.ariaLabel).toBe('Email input');
  });

  it('should set autocomplete', () => {
    const input = new EonEmailInput();
    input.autocomplete = 'off';
    expect(input.autocomplete).toBe('off');
  });

  it('should set pattern', () => {
    const input = new EonEmailInput();
    input.pattern = '[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,}$';
    expect(input.pattern).toBe('[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,}$');
  });

  it('should set minLength', () => {
    const input = new EonEmailInput();
    input.minLength = 5;
    expect(input.minLength).toBe(5);
  });

  it('should set maxLength', () => {
    const input = new EonEmailInput();
    input.maxLength = 100;
    expect(input.maxLength).toBe(100);
  });

  it('should set size', () => {
    const input = new EonEmailInput();
    input.size = 30;
    expect(input.size).toBe(30);
  });
});
