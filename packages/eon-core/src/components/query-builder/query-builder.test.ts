import { describe, expect, it } from 'vitest';
import { EonQueryBuilder } from './query-builder';

describe('EonQueryBuilder', () => {
  it('should have default values', () => {
    const builder = new EonQueryBuilder();
    expect(builder.name).toBe('');
    expect(builder.label).toBe('');
    expect(builder.value).toBe('');
    expect(builder.disabled).toBe(false);
    expect(builder.readOnly).toBe(false);
    expect(builder.required).toBe(false);
    expect(builder.invalid).toBe(false);
    expect(builder.helpText).toBe('');
    expect(builder.errorText).toBe('');
    expect(builder.ariaLabel).toBe('');
    expect(builder.fields).toBe('');
    expect(builder.rules).toBe('');
    expect(builder.showOperators).toBe(true);
    expect(builder.showAndOr).toBe(true);
    expect(builder.maxDepth).toBe(3);
    expect(builder.showClearButton).toBe(true);
    expect(builder.clearLabel).toBe('Clear');
  });

  it('should set name', () => {
    const builder = new EonQueryBuilder();
    builder.name = 'query';
    expect(builder.name).toBe('query');
  });

  it('should set label', () => {
    const builder = new EonQueryBuilder();
    builder.label = 'Filter Rules';
    expect(builder.label).toBe('Filter Rules');
  });

  it('should set value', () => {
    const builder = new EonQueryBuilder();
    builder.value = '{"and":[{"field":"name","operator":"equals","value":"test"}]}';
    expect(builder.value).toBe('{"and":[{"field":"name","operator":"equals","value":"test"}]}');
  });

  it('should be disabled', () => {
    const builder = new EonQueryBuilder();
    builder.disabled = true;
    expect(builder.disabled).toBe(true);
  });

  it('should be read-only', () => {
    const builder = new EonQueryBuilder();
    builder.readOnly = true;
    expect(builder.readOnly).toBe(true);
  });

  it('should be required', () => {
    const builder = new EonQueryBuilder();
    builder.required = true;
    expect(builder.required).toBe(true);
  });

  it('should be invalid', () => {
    const builder = new EonQueryBuilder();
    builder.invalid = true;
    expect(builder.invalid).toBe(true);
  });

  it('should render with helpText', () => {
    const builder = new EonQueryBuilder();
    builder.helpText = 'Build your query using rules';
    expect(builder.helpText).toBe('Build your query using rules');
  });

  it('should render with errorText', () => {
    const builder = new EonQueryBuilder();
    builder.errorText = 'Invalid query';
    expect(builder.errorText).toBe('Invalid query');
  });

  it('should set ariaLabel', () => {
    const builder = new EonQueryBuilder();
    builder.ariaLabel = 'Query builder';
    expect(builder.ariaLabel).toBe('Query builder');
  });

  it('should set fields', () => {
    const builder = new EonQueryBuilder();
    builder.fields = 'name,age,city';
    expect(builder.fields).toBe('name,age,city');
  });

  it('should set rules', () => {
    const builder = new EonQueryBuilder();
    builder.rules = '{"field":"name","operator":"equals","value":"test"}';
    expect(builder.rules).toBe('{"field":"name","operator":"equals","value":"test"}');
  });

  it('should show operators', () => {
    const builder = new EonQueryBuilder();
    builder.showOperators = false;
    expect(builder.showOperators).toBe(false);
  });

  it('should show and/or', () => {
    const builder = new EonQueryBuilder();
    builder.showAndOr = false;
    expect(builder.showAndOr).toBe(false);
  });

  it('should set max depth', () => {
    const builder = new EonQueryBuilder();
    builder.maxDepth = 5;
    expect(builder.maxDepth).toBe(5);
  });

  it('should show clear button', () => {
    const builder = new EonQueryBuilder();
    builder.showClearButton = false;
    expect(builder.showClearButton).toBe(false);
  });

  it('should set clear label', () => {
    const builder = new EonQueryBuilder();
    builder.clearLabel = 'Reset';
    expect(builder.clearLabel).toBe('Reset');
  });
});
