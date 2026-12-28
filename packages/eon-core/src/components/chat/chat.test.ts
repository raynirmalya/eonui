import { describe, expect, it } from 'vitest';
import { EonChat } from './chat';

describe('EonChat', () => {
  it('has default values', () => {
    const component = new EonChat();
    expect(component.label).toBe('Support conversation');
    expect(component.user).toBe('John Doe');
    expect(component.status).toBe('Online now');
    expect(component.showStatus).toBe(true);
    expect(component.placeholder).toBe('Type a message');
    expect(component.emptyStateText).toBe('No messages yet.');
    expect(component.composerHelpText).toBe('Press Ctrl+Enter to send quickly.');
    expect(component.sendLabel).toBe('Send');
    expect(component.attachButtonText).toBe('Attach sample files');
    expect(component.removeAttachmentsLabel).toBe('Remove files');
    expect(component.attachmentPreset).toBe('Screenshot.png~10 KB,Instructions.pdf~10 KB');
    expect(component.disabled).toBe(false);
    expect(component.showComposer).toBe(true);
    expect(component.attachmentsEnabled).toBe(false);
    expect(component.showAvatars).toBe(true);
    expect(component.composerRows).toBe(3);
    expect(component.maxAttachments).toBe(4);
    expect(component.showAttachmentSizes).toBe(true);
    expect(component.messages).toBe("other|Support Agent|11:51 PM|Hello, John!\\nHow can I assist you today?|Yesterday 4/14/2026|;;self|John Doe|11:53 PM|Hi, I'm having trouble accessing my account.|Yesterday 4/14/2026|Pic1.png~10 KB,Pic2.png~10 KB;;other|Support Agent|11:53 PM|I can help with that. Can you please confirm your user ID for security purposes?|Yesterday 4/14/2026|");
  });

  it('sets label property', () => {
    const component = new EonChat();
    component.label = 'test-value';
    expect(component.label).toBe('test-value');
  });

  it('sets user property', () => {
    const component = new EonChat();
    component.user = 'test-value';
    expect(component.user).toBe('test-value');
  });

  it('sets status property', () => {
    const component = new EonChat();
    component.status = 'test-value';
    expect(component.status).toBe('test-value');
  });

  it('sets showStatus property', () => {
    const component = new EonChat();
    component.showStatus = true;
    expect(component.showStatus).toBe(true);
  });

  it('sets placeholder property', () => {
    const component = new EonChat();
    component.placeholder = 'test-value';
    expect(component.placeholder).toBe('test-value');
  });

  it('sets emptyStateText property', () => {
    const component = new EonChat();
    component.emptyStateText = 'test-value';
    expect(component.emptyStateText).toBe('test-value');
  });

  it('sets composerHelpText property', () => {
    const component = new EonChat();
    component.composerHelpText = 'test-value';
    expect(component.composerHelpText).toBe('test-value');
  });

  it('sets sendLabel property', () => {
    const component = new EonChat();
    component.sendLabel = 'test-value';
    expect(component.sendLabel).toBe('test-value');
  });

  it('sets attachButtonText property', () => {
    const component = new EonChat();
    component.attachButtonText = 'test-value';
    expect(component.attachButtonText).toBe('test-value');
  });

  it('sets removeAttachmentsLabel property', () => {
    const component = new EonChat();
    component.removeAttachmentsLabel = 'test-value';
    expect(component.removeAttachmentsLabel).toBe('test-value');
  });

  it('sets attachmentPreset property', () => {
    const component = new EonChat();
    component.attachmentPreset = 'test-value';
    expect(component.attachmentPreset).toBe('test-value');
  });

  it('sets disabled property', () => {
    const component = new EonChat();
    component.disabled = true;
    expect(component.disabled).toBe(true);
  });

  it('sets showComposer property', () => {
    const component = new EonChat();
    component.showComposer = true;
    expect(component.showComposer).toBe(true);
  });

  it('sets attachmentsEnabled property', () => {
    const component = new EonChat();
    component.attachmentsEnabled = true;
    expect(component.attachmentsEnabled).toBe(true);
  });

  it('sets showAvatars property', () => {
    const component = new EonChat();
    component.showAvatars = true;
    expect(component.showAvatars).toBe(true);
  });

  it('sets composerRows property', () => {
    const component = new EonChat();
    component.composerRows = 999;
    expect(component.composerRows).toBe(999);
  });

  it('sets maxAttachments property', () => {
    const component = new EonChat();
    component.maxAttachments = 999;
    expect(component.maxAttachments).toBe(999);
  });

  it('sets showAttachmentSizes property', () => {
    const component = new EonChat();
    component.showAttachmentSizes = true;
    expect(component.showAttachmentSizes).toBe(true);
  });

  it('sets messages property', () => {
    const component = new EonChat();
    component.messages = 'test-value';
    expect(component.messages).toBe('test-value');
  });

});
