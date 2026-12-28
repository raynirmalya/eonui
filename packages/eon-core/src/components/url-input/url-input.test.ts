import { describe, expect, it } from 'vitest';
import { EonUrlInput } from './url-input';

describe('EonUrlInput', () => {
  it('should have default values', () => {
    const input = new EonUrlInput();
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
    expect(input.autocomplete).toBe('url');
    expect(input.minLength).toBe(0);
    expect(input.maxLength).toBe(0);
    expect(input.size).toBe(0);
  });

  it('should set name', () => {
    const input = new EonUrlInput();
    input.name = 'website';
    expect(input.name).toBe('website');
  });

  it('should set label', () => {
    const input = new EonUrlInput();
    input.label = 'Website URL';
    expect(input.label).toBe('Website URL');
  });

  it('should set placeholder', () => {
    const input = new EonUrlInput();
    input.placeholder = 'https://example.com';
    expect(input.placeholder).toBe('https://example.com');
  });

  it('should set value', () => {
    const input = new EonUrlInput();
    input.value = 'https://example.com';
    expect(input.value).toBe('https://example.com');
  });

  it('should be disabled', () => {
    const input = new EonUrlInput();
    input.disabled = true;
    expect(input.disabled).toBe(true);
  });

  it('should be read-only', () => {
    const input = new EonUrlInput();
    input.readOnly = true;
    expect(input.readOnly).toBe(true);
  });

  it('should be required', () => {
    const input = new EonUrlInput();
    input.required = true;
    expect(input.required).toBe(true);
  });

  it('should be invalid', () => {
    const input = new EonUrlInput();
    input.invalid = true;
    expect(input.invalid).toBe(true);
  });

  it('should render with helpText', () => {
    const input = new EonUrlInput();
    input.helpText = 'Enter a valid URL';
    expect(input.helpText).toBe('Enter a valid URL');
  });

  it('should render with errorText', () => {
    const input = new EonUrlInput();
    input.errorText = 'Please enter a valid URL';
    expect(input.errorText).toBe('Please enter a valid URL');
  });

  it('should set ariaLabel', () => {
    const input = new EonUrlInput();
    input.ariaLabel = 'URL input';
    expect(input.ariaLabel).toBe('URL input');
  });

  it('should set autocomplete', () => {
    const input = new EonUrlInput();
    input.autocomplete = 'off';
    expect(input.autocomplete).toBe('off');
  });

  it('should set minLength', () => {
    const input = new EonUrlInput();
    input.minLength = 5;
    expect(input.minLength).toBe(5);
  });

  it('should set maxLength', () => {
    const input = new EonUrlInput();
    input.maxLength = 200;
    expect(input.maxLength).toBe(200);
  });

  it('should set size', () => {
    const input = new EonUrlInput();
    input.size = 40;
    expect(input.size).toBe(40);
  });
});
