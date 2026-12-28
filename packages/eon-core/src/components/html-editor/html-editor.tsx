import DOMPurify from 'dompurify';
const clean = (html: string) => DOMPurify.sanitize(html, {
  USE_PROFILES: { html: true }, FORBID_TAGS: ['style','form','input','button','textarea','select','base','link','meta','iframe','object','embed'],
  FORBID_ATTR: ['style','srcset'], SANITIZE_NAMED_PROPS: true
});
import { syncField } from '../shared/form';
import { AttachInternals, Component, Element, Event, EventEmitter, Method, Prop, State, Watch, h, Host } from '@stencil/core';

const defaultValue = `
<h1>Formatted Text Editor (HTML Editor)</h1>
<p>Eon HTML Editor helps you format text, create lists, and embed links or media without leaving the design system.</p>
<ul>
  <li>Inline emphasis and headings</li>
  <li>Links, lists, and block quotes</li>
  <li>Lightweight media insertion</li>
</ul>
<blockquote>Use Eon HTML Editor for editorial experiences, settings pages, and knowledge workflows.</blockquote>
`;

@Component({
  tag: 'eon-html-editor',
  styleUrls: ['html-editor.scss', '../shared/field.css'],
  formAssociated: true,
  shadow: true
})
export class EonHtmlEditor {
  @AttachInternals() internals!: ElementInternals;
  @Prop({ reflect: true }) name = '';
  @Prop() required = false;
  @Prop() invalid = false;
  @Prop() errorText = '';
  private initialField?: ReturnType<EonHtmlEditor['fieldSnapshot']>;
  private fieldSnapshot() { return { value: this.value }; }
  formResetCallback() {
    this.sourceMode=false; this.insertion=null;
    if (this.initialField) Object.assign(this, this.initialField);
    this.syncValue(this.value);
    this.syncSubmission();
  }
  private syncSubmission() {
    this.initialField ??= this.fieldSnapshot();
    syncField(this.internals, this, [clean(this.value)]);
  }
  componentDidRender() { this.syncSubmission(); }
  @Element() host!: HTMLElement;
  @Prop({ mutable: true }) value = defaultValue;
  @Prop() placeholder = 'Start writing...';
  @Prop() height = '30rem';
  @Prop() disabled = false;
  @Prop() readOnly = false;
  @Prop() showToolbar = true;
  @Prop() showWordCount = true;
  @Prop() showSourceToggle = true;
  @Prop() toolbarPreset: 'full' | 'minimal' = 'full';

  @State() html = defaultValue;
  @State() sourceMode = false;

  @Event() eonChange: EventEmitter<{ value: string }>;

  private editor?: HTMLDivElement;

  @Watch('value')
  syncValue(nextValue: string) {
    if (this.sourceMode) return;
    nextValue = clean(nextValue);
    this.html = nextValue;
    if (this.editor && this.editor.innerHTML !== nextValue) {
      this.editor.innerHTML = nextValue;
    }
  }

  componentWillLoad() {
    this.html = clean(this.value);
  }

  @Method()
  async focusEditor(): Promise<void> {
    this.editor?.focus();
  }

  @Method()
  async clear(): Promise<void> {
    this.html = '';
    this.value = '';
    if (this.editor) {
      this.editor.innerHTML = '';
    }
    this.eonChange.emit({ value: '' });
  }

  @Method()
  async toggleSourceView(): Promise<void> {
    this.insertion=null;
    if (this.sourceMode) {
      this.html = clean(this.html);
      this.value = this.html;
    }
    this.sourceMode = !this.sourceMode;
  }

  private syncFromEditor() {
    this.html = clean(this.editor?.innerHTML ?? '');
    this.value = this.html;
    this.eonChange.emit({ value: this.html });
  }

  private applyCommand(command: string, argument?: string) {
    if (this.disabled || this.readOnly) {
      return;
    }

    this.editor?.focus();
    document.execCommand(command, false, argument);
    this.syncFromEditor();
  }

  @State() insertion: 'link' | 'image' | null = null;
  @State() addressError = '';
  private address?: HTMLInputElement;
  private description?: HTMLInputElement;
  private savedRange?: Range;
  private beginInsert(kind: 'link' | 'image') {
    const selection = window.getSelection();
    this.savedRange = selection?.rangeCount && this.editor?.contains(selection.anchorNode)
      ? selection.getRangeAt(0).cloneRange() : undefined;
    this.addressError = '';
    this.insertion = kind;
    requestAnimationFrame(() => this.address?.focus());
  }
  private confirmInsert() {
    if (this.disabled || this.readOnly || this.sourceMode) return;
    let url: URL;
    try {
      url = new URL(this.address?.value.trim() || '');
      if (url.protocol !== 'https:') throw new Error();
    } catch {
      this.addressError = 'Enter a full https:// address.';
      this.address?.focus();
      return;
    }
    const text = this.description?.value.trim();
    if (this.insertion === 'image' && !text) {
      this.addressError = 'Describe this image for screen readers.';
      this.description?.focus();
      return;
    }
    this.editor?.focus();
    const selection = window.getSelection();
    if (this.savedRange && this.editor?.contains(this.savedRange.commonAncestorContainer)) {
      selection?.removeAllRanges();
      selection?.addRange(this.savedRange);
    }
    const node = document.createElement(this.insertion === 'image' ? 'img' : 'a');
    if (node instanceof HTMLImageElement) {
      node.src = url.href;
      node.alt = text || '';
    } else {
      node.href = url.href;
      node.textContent = text || selection?.toString() || url.href;
    }
    this.applyCommand('insertHTML', node.outerHTML);
    this.insertion = null;
  }

  private insertCodeBlock() {
    this.applyCommand('insertHTML', '<pre><code>const workspace = { name: "Eon UI", stage: "review" };</code></pre>');
  }

  private insertTable() {
    this.applyCommand(
      'insertHTML',
      '<table><thead><tr><th>Milestone</th><th>Owner</th></tr></thead><tbody><tr><td>Design review</td><td>Maya</td></tr><tr><td>QA signoff</td><td>Victor</td></tr></tbody></table>'
    );
  }

  private insertCallout() {
    this.applyCommand(
      'insertHTML',
      '<aside class="callout"><strong>Review note</strong><p>Use callouts for policy changes, handoff notes, and guidance that should stay visually distinct.</p></aside>'
    );
  }

  private get plainText(): string {
    const template=document.createElement('template');
    template.innerHTML=clean(this.html).replace(/<\/(p|li|h[1-6]|div)>|<br\s*\/?>/gi,' ');
    return (template.content.textContent || '').replace(/\s+/g,' ').trim();
  }

  private get textLength(): number {
    return this.plainText.length;
  }

  private get wordCount(): number {
    const text=this.plainText;
    return text ? text.split(/\s+/).length : 0;
  }

  render() {
    const locked = this.disabled || this.readOnly;

    return (
      <Host>
        <div class="shell" part="base">
          {this.showToolbar ? (
            <div class="toolbar" part="toolbar">
              <div class="group">
                <button type="button" onClick={() => this.applyCommand('undo')} disabled={locked || this.sourceMode}>Undo</button>
                <button type="button" onClick={() => this.applyCommand('redo')} disabled={locked || this.sourceMode}>Redo</button>
              </div>
              {this.toolbarPreset === 'full' ? (
                <div class="group">
                  <select
                    aria-label="Font family"
                    onInput={(event) => this.applyCommand('fontName', (event.target as HTMLSelectElement).value)}
                    disabled={locked || this.sourceMode}
                  >
                    <option value="Arial">Arial</option>
                    <option value="Georgia">Georgia</option>
                    <option value="Inter">Inter</option>
                    <option value="Verdana">Verdana</option>
                  </select>
                  <select
                    aria-label="Font size"
                    onInput={(event) => this.applyCommand('fontSize', (event.target as HTMLSelectElement).value)}
                    disabled={locked || this.sourceMode}
                  >
                    <option value="3">Body</option>
                    <option value="4">Lead</option>
                    <option value="5">Heading</option>
                  </select>
                </div>
              ) : null}
              <div class="group">
                <button type="button" onClick={() => this.applyCommand('bold')} disabled={locked || this.sourceMode} aria-label="Bold">B</button>
                <button type="button" onClick={() => this.applyCommand('italic')} disabled={locked || this.sourceMode} aria-label="Italic">I</button>
                <button type="button" onClick={() => this.applyCommand('underline')} disabled={locked || this.sourceMode} aria-label="Underline">U</button>
                <button type="button" onClick={() => this.applyCommand('strikeThrough')} disabled={locked || this.sourceMode} aria-label="Strikethrough">S</button>
                {this.toolbarPreset === 'full' ? <button type="button" onClick={() => this.applyCommand('justifyLeft')} disabled={locked || this.sourceMode}>Left</button> : null}
                {this.toolbarPreset === 'full' ? <button type="button" onClick={() => this.applyCommand('justifyCenter')} disabled={locked || this.sourceMode}>Center</button> : null}
                {this.toolbarPreset === 'full' ? <button type="button" onClick={() => this.applyCommand('justifyRight')} disabled={locked || this.sourceMode}>Right</button> : null}
              </div>
              <div class="group">
                <select
                  aria-label="Block style"
                  onInput={(event) => this.applyCommand('formatBlock', (event.target as HTMLSelectElement).value)}
                  disabled={locked || this.sourceMode}
                >
                  <option value="P">Paragraph</option>
                  <option value="H1">Heading 1</option>
                  <option value="H2">Heading 2</option>
                  <option value="BLOCKQUOTE">Quote</option>
                </select>
                <button type="button" onClick={() => this.applyCommand('insertUnorderedList')} disabled={locked || this.sourceMode}>List</button>
                <button type="button" onClick={() => this.applyCommand('insertOrderedList')} disabled={locked || this.sourceMode}>1.</button>
                {this.toolbarPreset === 'full' ? <button type="button" onClick={() => this.beginInsert('link')} disabled={locked || this.sourceMode}>Link</button> : null}
                {this.toolbarPreset === 'full' ? <button type="button" onClick={() => this.beginInsert('image')} disabled={locked || this.sourceMode}>Image</button> : null}
                {this.toolbarPreset === 'full' ? <button type="button" onClick={() => this.insertTable()} disabled={locked || this.sourceMode}>Table</button> : null}
                {this.toolbarPreset === 'full' ? <button type="button" onClick={() => this.insertCodeBlock()} disabled={locked || this.sourceMode}>Code</button> : null}
                {this.toolbarPreset === 'full' ? <button type="button" onClick={() => this.insertCallout()} disabled={locked || this.sourceMode}>Callout</button> : null}
                <button type="button" onClick={() => this.clear()} disabled={locked}>Clear</button>
              </div>
              {this.showSourceToggle ? (
                <div class="group">
                  <button type="button" class={{ selected: this.sourceMode }} onClick={() => void this.toggleSourceView()} disabled={this.disabled}>
                    {this.sourceMode ? 'Preview' : 'HTML'}
                  </button>
                </div>
              ) : null}
            </div>
          ) : null}
          {this.insertion && !locked && !this.sourceMode ? (
            <div class="insert-panel" role="group" aria-label="Insert media" onKeyDown={event=>{
              if(event.key==='Escape'){ this.insertion=null;this.editor?.focus(); }
              if(event.key==='Enter' && event.target instanceof HTMLInputElement){ event.preventDefault(); this.confirmInsert(); }
            }}>
              <input type="url" aria-label="HTTPS address" placeholder="https://" ref={el=>this.address=el}/>
              <input aria-label={this.insertion==='image'?'Image description':'Link text'} placeholder={this.insertion==='image'?'Image description':'Link text (optional)'} ref={el=>this.description=el}/>
              <button type="button" onClick={()=>this.confirmInsert()}>Insert {this.insertion}</button>
              <button type="button" onClick={()=>{this.insertion=null;this.editor?.focus()}}>Cancel</button>
              <span role="alert">{this.addressError}</span>
            </div>
          ):null}
          {this.sourceMode ? (
            <textarea aria-label="HTML source"
              class={{ source: true, disabled: locked }}
              part="editor"
              style={{ minHeight: this.height }}
              value={this.html}
              placeholder={this.placeholder}
              readOnly={locked}
              onInput={(event) => {
                this.html = (event.target as HTMLTextAreaElement).value;
                this.value = clean(this.html);
                this.eonChange.emit({ value: this.value });
              }}
            ></textarea>
          ) : (
            <div
              class={{ editor: true, disabled: locked }}
              part="editor"
              style={{ minHeight: this.height }}
              contentEditable={!locked}
              role="textbox" aria-label="Rich text" aria-multiline="true" aria-readonly={String(locked)}
              onPaste={event => {
                event.preventDefault();
                if (!locked) document.execCommand('insertText', false, event.clipboardData?.getData('text/plain') || '');
              }}
              onDrop={event => event.preventDefault()}
              innerHTML={this.html}
              data-placeholder={this.placeholder}
              onInput={() => this.syncFromEditor()}
              ref={(element) => (this.editor = element as HTMLDivElement)}
            ></div>
          )}
          <div class="footer" part="footer">
            <span>{this.textLength} characters{this.showWordCount ? ` · ${this.wordCount} words` : ''}</span>
            <span>{locked ? 'Read only' : this.sourceMode ? 'HTML source' : 'Editable'}</span>
          </div>
        </div>
      </Host>
    );
  }
}
