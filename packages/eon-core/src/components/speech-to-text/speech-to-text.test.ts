import { describe, expect, it } from 'vitest';
import { EonSpeechToText } from './speech-to-text';

describe('EonSpeechToText', () => {
  it('has default values', () => {
    const component = new EonSpeechToText();
    expect(component.name).toBe('');
    expect(component.required).toBe(false);
    expect(component.invalid).toBe(false);
    expect(component.errorText).toBe('');
    expect(component.label).toBe('Use voice recognition');
    expect(component.startText).toBe('Start listening');
    expect(component.stopText).toBe('Stop listening');
    expect(component.hint).toBe('Recognized text will appear here...');
    expect(component.language).toBe('en-US');
    expect(component.disabled).toBe(false);
    expect(component.interimResults).toBe(true);
    expect(component.continuous).toBe(false);
    expect(component.animation).toBe(true);
    expect(component.value).toBe('');
    expect(component.showTranscript).toBe(true);
    expect(component.showClearButton).toBe(true);
    expect(component.clearOnStart).toBe(false);
    expect(component.autoStopAfterFinal).toBe(false);
    expect(component.maxLength).toBe(0);
    expect(component.showOptions).toBe(false);
    expect(component.availableLanguages).toBe('en-US|English (US);en-GB|English (UK);hi-IN|Hindi;fr-FR|French');
  });

  it('sets name property', () => {
    const component = new EonSpeechToText();
    component.name = 'test-value';
    expect(component.name).toBe('test-value');
  });

  it('sets required property', () => {
    const component = new EonSpeechToText();
    component.required = true;
    expect(component.required).toBe(true);
  });

  it('sets invalid property', () => {
    const component = new EonSpeechToText();
    component.invalid = true;
    expect(component.invalid).toBe(true);
  });

  it('sets errorText property', () => {
    const component = new EonSpeechToText();
    component.errorText = 'test-value';
    expect(component.errorText).toBe('test-value');
  });

  it('sets label property', () => {
    const component = new EonSpeechToText();
    component.label = 'test-value';
    expect(component.label).toBe('test-value');
  });

  it('sets startText property', () => {
    const component = new EonSpeechToText();
    component.startText = 'test-value';
    expect(component.startText).toBe('test-value');
  });

  it('sets stopText property', () => {
    const component = new EonSpeechToText();
    component.stopText = 'test-value';
    expect(component.stopText).toBe('test-value');
  });

  it('sets hint property', () => {
    const component = new EonSpeechToText();
    component.hint = 'test-value';
    expect(component.hint).toBe('test-value');
  });

  it('sets language property', () => {
    const component = new EonSpeechToText();
    component.language = 'test-value';
    expect(component.language).toBe('test-value');
  });

  it('sets disabled property', () => {
    const component = new EonSpeechToText();
    component.disabled = true;
    expect(component.disabled).toBe(true);
  });

  it('sets interimResults property', () => {
    const component = new EonSpeechToText();
    component.interimResults = true;
    expect(component.interimResults).toBe(true);
  });

  it('sets continuous property', () => {
    const component = new EonSpeechToText();
    component.continuous = true;
    expect(component.continuous).toBe(true);
  });

  it('sets animation property', () => {
    const component = new EonSpeechToText();
    component.animation = true;
    expect(component.animation).toBe(true);
  });

  it('sets value property', () => {
    const component = new EonSpeechToText();
    component.value = 'test-value';
    expect(component.value).toBe('test-value');
  });

  it('sets showTranscript property', () => {
    const component = new EonSpeechToText();
    component.showTranscript = true;
    expect(component.showTranscript).toBe(true);
  });

  it('sets showClearButton property', () => {
    const component = new EonSpeechToText();
    component.showClearButton = true;
    expect(component.showClearButton).toBe(true);
  });

  it('sets clearOnStart property', () => {
    const component = new EonSpeechToText();
    component.clearOnStart = true;
    expect(component.clearOnStart).toBe(true);
  });

  it('sets autoStopAfterFinal property', () => {
    const component = new EonSpeechToText();
    component.autoStopAfterFinal = true;
    expect(component.autoStopAfterFinal).toBe(true);
  });

  it('sets maxLength property', () => {
    const component = new EonSpeechToText();
    component.maxLength = 999;
    expect(component.maxLength).toBe(999);
  });

  it('sets showOptions property', () => {
    const component = new EonSpeechToText();
    component.showOptions = true;
    expect(component.showOptions).toBe(true);
  });

  it('sets availableLanguages property', () => {
    const component = new EonSpeechToText();
    component.availableLanguages = 'test-value';
    expect(component.availableLanguages).toBe('test-value');
  });
});
