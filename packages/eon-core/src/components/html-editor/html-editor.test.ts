import { describe, expect, it } from 'vitest';
import { EonHtmlEditor } from './html-editor';

describe('EonHtmlEditor', () => {
  it('has default values', () => {
    const component = new EonHtmlEditor();
    expect(component.name).toBe('');
    expect(component.required).toBe(false);
    expect(component.invalid).toBe(false);
    expect(component.errorText).toBe('');
    expect(component.value).toBe("\n<h1>Formatted Text Editor (HTML Editor)</h1>\n<p>Eon HTML Editor helps you format text, create lists, and embed links or media without leaving the design system.</p>\n<ul>\n  <li>Inline emphasis and headings</li>\n  <li>Links, lists, and block quotes</li>\n  <li>Lightweight media insertion</li>\n</ul>\n<blockquote>Use Eon HTML Editor for editorial experiences, settings pages, and knowledge workflows.</blockquote>\n");
    expect(component.placeholder).toBe('Start writing...');
    expect(component.height).toBe('30rem');
    expect(component.disabled).toBe(false);
    expect(component.readOnly).toBe(false);
    expect(component.showToolbar).toBe(true);
    expect(component.showWordCount).toBe(true);
    expect(component.showSourceToggle).toBe(true);
  });

  it('sets name property', () => {
    const component = new EonHtmlEditor();
    component.name = 'test-value';
    expect(component.name).toBe('test-value');
  });

  it('sets required property', () => {
    const component = new EonHtmlEditor();
    component.required = true;
    expect(component.required).toBe(true);
  });

  it('sets invalid property', () => {
    const component = new EonHtmlEditor();
    component.invalid = true;
    expect(component.invalid).toBe(true);
  });

  it('sets errorText property', () => {
    const component = new EonHtmlEditor();
    component.errorText = 'test-value';
    expect(component.errorText).toBe('test-value');
  });

  it('sets value property', () => {
    const component = new EonHtmlEditor();
    component.value = 'test-value';
    expect(component.value).toBe('test-value');
  });

  it('sets placeholder property', () => {
    const component = new EonHtmlEditor();
    component.placeholder = 'test-value';
    expect(component.placeholder).toBe('test-value');
  });

  it('sets height property', () => {
    const component = new EonHtmlEditor();
    component.height = 'test-value';
    expect(component.height).toBe('test-value');
  });

  it('sets disabled property', () => {
    const component = new EonHtmlEditor();
    component.disabled = true;
    expect(component.disabled).toBe(true);
  });

  it('sets readOnly property', () => {
    const component = new EonHtmlEditor();
    component.readOnly = true;
    expect(component.readOnly).toBe(true);
  });

  it('sets showToolbar property', () => {
    const component = new EonHtmlEditor();
    component.showToolbar = true;
    expect(component.showToolbar).toBe(true);
  });

  it('sets showWordCount property', () => {
    const component = new EonHtmlEditor();
    component.showWordCount = true;
    expect(component.showWordCount).toBe(true);
  });

  it('sets showSourceToggle property', () => {
    const component = new EonHtmlEditor();
    component.showSourceToggle = true;
    expect(component.showSourceToggle).toBe(true);
  });

});
