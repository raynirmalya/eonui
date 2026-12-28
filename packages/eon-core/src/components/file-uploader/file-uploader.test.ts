import { describe, expect, it } from 'vitest';
import { EonFileUploader } from './file-uploader';

describe('EonFileUploader', () => {
  it('has default values', () => {
    const component = new EonFileUploader();
    expect(component.name).toBe('');
    expect(component.label).toBe('');
    expect(component.accept).toBe('');
    expect(component.multiple).toBe(false);
    expect(component.disabled).toBe(false);
    expect(component.required).toBe(false);
    expect(component.invalid).toBe(false);
    expect(component.helpText).toBe('');
    expect(component.errorText).toBe('');
    expect(component.dropzone).toBe(true);
    expect(component.maxFiles).toBe(0);
    expect(component.maxFileSize).toBe(0);
    expect(component.showFileList).toBe(true);
    expect(component.browseText).toBe('Select files');
    expect(component.dropzoneHint).toBe('Or drag files here');
    expect(component.uploadButtonText).toBe('Upload selected files');
    expect(component.clearButtonText).toBe('Clear all');
    expect(component.emptyStateText).toBe('No files selected yet.');
  });

  it('sets name property', () => {
    const component = new EonFileUploader();
    component.name = 'test-value';
    expect(component.name).toBe('test-value');
  });

  it('sets label property', () => {
    const component = new EonFileUploader();
    component.label = 'test-value';
    expect(component.label).toBe('test-value');
  });

  it('sets accept property', () => {
    const component = new EonFileUploader();
    component.accept = 'test-value';
    expect(component.accept).toBe('test-value');
  });

  it('sets multiple property', () => {
    const component = new EonFileUploader();
    component.multiple = true;
    expect(component.multiple).toBe(true);
  });

  it('sets disabled property', () => {
    const component = new EonFileUploader();
    component.disabled = true;
    expect(component.disabled).toBe(true);
  });

  it('sets required property', () => {
    const component = new EonFileUploader();
    component.required = true;
    expect(component.required).toBe(true);
  });

  it('sets invalid property', () => {
    const component = new EonFileUploader();
    component.invalid = true;
    expect(component.invalid).toBe(true);
  });

  it('sets helpText property', () => {
    const component = new EonFileUploader();
    component.helpText = 'test-value';
    expect(component.helpText).toBe('test-value');
  });

  it('sets errorText property', () => {
    const component = new EonFileUploader();
    component.errorText = 'test-value';
    expect(component.errorText).toBe('test-value');
  });

  it('sets dropzone property', () => {
    const component = new EonFileUploader();
    component.dropzone = true;
    expect(component.dropzone).toBe(true);
  });

  it('sets maxFiles property', () => {
    const component = new EonFileUploader();
    component.maxFiles = 999;
    expect(component.maxFiles).toBe(999);
  });

  it('sets maxFileSize property', () => {
    const component = new EonFileUploader();
    component.maxFileSize = 999;
    expect(component.maxFileSize).toBe(999);
  });

  it('sets showFileList property', () => {
    const component = new EonFileUploader();
    component.showFileList = true;
    expect(component.showFileList).toBe(true);
  });

  it('sets browseText property', () => {
    const component = new EonFileUploader();
    component.browseText = 'test-value';
    expect(component.browseText).toBe('test-value');
  });

  it('sets dropzoneHint property', () => {
    const component = new EonFileUploader();
    component.dropzoneHint = 'test-value';
    expect(component.dropzoneHint).toBe('test-value');
  });

  it('sets uploadButtonText property', () => {
    const component = new EonFileUploader();
    component.uploadButtonText = 'test-value';
    expect(component.uploadButtonText).toBe('test-value');
  });

  it('sets clearButtonText property', () => {
    const component = new EonFileUploader();
    component.clearButtonText = 'test-value';
    expect(component.clearButtonText).toBe('test-value');
  });

  it('sets emptyStateText property', () => {
    const component = new EonFileUploader();
    component.emptyStateText = 'test-value';
    expect(component.emptyStateText).toBe('test-value');
  });

});
