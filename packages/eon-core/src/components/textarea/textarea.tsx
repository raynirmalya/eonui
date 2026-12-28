import { syncField } from '../shared/form';
import { AttachInternals, Component, Element, Event, EventEmitter, h, Host, Prop } from '@stencil/core';
import { createId } from '@eonui/utils';

@Component({
  tag: 'eon-textarea',
  styleUrls: ['textarea.scss', '../shared/field.css'],
  formAssociated: true,
  shadow: true
})
export class EonTextarea {
  @AttachInternals() internals!: ElementInternals;
  @Prop({ reflect: true }) name = '';
  private initialField?: ReturnType<EonTextarea['fieldSnapshot']>;
  private fieldSnapshot() { return { value: this.value }; }
  formResetCallback() {
    if (this.initialField) Object.assign(this, this.initialField);
    this.syncSubmission();
  }
  private syncSubmission() {
    this.initialField ??= this.fieldSnapshot();
    syncField(this.internals, this, [this.value]);
  }
  @Element() host!: HTMLElement;
  @Prop() label = '';
  @Prop({ mutable: true }) value = '';
  @Prop() placeholder = '';
  @Prop() rows = 4;
  @Prop() helpText = '';
  @Prop() errorText = '';
  @Prop() disabled = false;
  @Prop() readOnly = false;
  @Prop() required = false;
  @Prop() invalid = false;
  @Prop() maxRows = 0;
  @Prop() autoResize = false;
  @Prop() maxLength?: number;
  @Prop() showCount = false;

  @Event() eonInput: EventEmitter<{ value: string }>;
  private textareaId = createId('eon-textarea');
  private helpTextId = createId('eon-textarea-help');
  private errorTextId = createId('eon-textarea-error');
  private counterId = createId('eon-textarea-count');
  private textarea?: HTMLTextAreaElement;

  componentDidLoad() {
    this.syncHeight();
  }

  componentDidRender() {
    this.syncSubmission();
    this.syncHeight();
  }

  private onInput = (event: Event) => {
    this.value = (event.target as HTMLTextAreaElement).value;
    this.eonInput.emit({ value: this.value });
    this.syncHeight();
  };

  private syncHeight() {
    if (!this.textarea) return;
    if (!this.autoResize) {
      this.textarea.style.removeProperty('height');
      this.textarea.style.removeProperty('overflow-y');
      return;
    }

    this.textarea.style.height = 'auto';
    const style = getComputedStyle(this.textarea);
    const line = parseFloat(style.lineHeight) || 20;
    const limit = this.maxRows > 0 ? Math.max(this.rows, this.maxRows) * line + parseFloat(style.paddingTop) + parseFloat(style.paddingBottom) + 2 : Infinity;
    this.textarea.style.height = Math.min(limit, this.textarea.scrollHeight + 2) + 'px';
    this.textarea.style.overflowY = this.textarea.scrollHeight > limit ? 'auto' : 'hidden';
  }

  render() {
    const describedBy = [
      this.helpText ? this.helpTextId : '',
      this.errorText ? this.errorTextId : '',
      this.showCount && Number.isFinite(this.maxLength) ? this.counterId : ''
    ]
      .filter(Boolean)
      .join(' ');
    return (
      <Host>
        <label part="label">
          {this.label ? <span class="label" id={`${this.textareaId}-label`}>{this.label}</span> : null}
          <div class="field" part="base">
            <textarea
              id={this.textareaId}
              value={this.value}
              rows={this.rows}
              placeholder={this.placeholder}
              disabled={this.disabled}
              readOnly={this.readOnly}
              required={this.required}
              maxLength={this.maxLength}
              aria-labelledby={this.label ? `${this.textareaId}-label` : undefined}
              aria-describedby={describedBy || undefined}
              aria-invalid={this.invalid || this.errorText ? 'true' : 'false'}
              onInput={this.onInput}
              part="control"
              ref={(element) => (this.textarea = element as HTMLTextAreaElement)}
            />
          </div>
        </label>
        {this.showCount && Number.isFinite(this.maxLength) ? (
          <div id={this.counterId} part="count" class="count">
            {this.value.length}/{this.maxLength}
          </div>
        ) : null}
        {this.helpText ? <div id={this.helpTextId} part="help-text" class="help-text">{this.helpText}</div> : null}
        {this.errorText ? <div id={this.errorTextId} part="error-text" class="error-text">{this.errorText}</div> : null}
      </Host>
    );
  }
}

export { EonTextarea as Textarea };
