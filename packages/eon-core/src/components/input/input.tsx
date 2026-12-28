import { syncField } from '../shared/form';
import { AttachInternals, Component, Event, EventEmitter, h, Host, Prop, State } from '@stencil/core';
import { createId } from '@eonui/utils';

@Component({
  tag: 'eon-input',
  styleUrls: ['input.scss', '../shared/field.css'],
  formAssociated: true,
  shadow: true
})
export class EonInput {
  @AttachInternals() internals!: ElementInternals;
  private formInput?: HTMLInputElement;
  private initialField?: ReturnType<EonInput['fieldSnapshot']>;
  private fieldSnapshot() { return { value: this.value }; }
  formResetCallback() {
    if (this.initialField) Object.assign(this, this.initialField);
    this.passwordVisible=false;
    if(this.formInput)this.formInput.value=this.value;
    this.syncSubmission();
  }
  private syncSubmission() {
    this.initialField ??= this.fieldSnapshot();
    syncField(this.internals, this, [this.value], this.formInput?.validationMessage || '');
  }
  componentDidRender() { this.syncSubmission(); }
  @Prop() label = '';
  @Prop({ mutable: true }) value = '';
  @Prop() placeholder = '';
  @Prop({ reflect: true }) name = '';
  @Prop() type: 'text' | 'email' | 'password' | 'search' = 'text';
  @Prop() helpText = '';
  @Prop() errorText = '';
  @Prop() disabled = false;
  @Prop() readOnly = false;
  @Prop() required = false;
  @Prop() invalid = false;
  @Prop() showClearButton = false;
  @Prop() showRevealButton = false;
  @Prop() autocomplete = '';
  @Prop() pattern?: string;
  @Prop() minLength?: number;
  @Prop() maxLength?: number;
  @Prop() showCount = false;

  @State() passwordVisible = false;

  @Event() eonInput: EventEmitter<{ value: string }>;
  private inputId = createId('eon-input');
  private helpTextId = createId('eon-input-help');
  private errorTextId = createId('eon-input-error');
  private counterId = createId('eon-input-count');

  private onInput = (event: Event) => {
    this.value = (event.target as HTMLInputElement).value;
    this.syncSubmission();
    this.eonInput.emit({ value: this.value });
  };

  private clearValue = () => {
    if (this.disabled || this.readOnly) {
      return;
    }

    this.value = '';
    if(this.formInput){ this.formInput.value=''; this.formInput.focus(); }
    this.syncSubmission();
    this.eonInput.emit({ value: this.value });
  };

  render() {
    const describedBy = [
      this.helpText ? this.helpTextId : '',
      this.errorText ? this.errorTextId : '',
      this.showCount && Number.isFinite(this.maxLength) ? this.counterId : ''
    ]
      .filter(Boolean)
      .join(' ');
    const resolvedType = this.type === 'password' && this.passwordVisible ? 'text' : this.type;
    const canShowClear = this.showClearButton && !!this.value && !this.disabled && !this.readOnly;
    const canShowReveal = this.type === 'password' && this.showRevealButton;
    const showActions = canShowClear || canShowReveal;

    return (
      <Host>
        <label part="label">
          {this.label ? <span class="label" id={`${this.inputId}-label`}>{this.label}{this.required ? <span aria-hidden="true"> *</span> : null}</span> : null}
          <div class={{ field: true, 'has-actions': showActions }} part="base">
            <input
              ref={el => (this.formInput = el)}
              id={this.inputId}
              part="control"
              name={this.name}
              type={resolvedType}
              value={this.value}
              placeholder={this.placeholder}
              disabled={this.disabled}
              readOnly={this.readOnly}
              required={this.required}
              autoComplete={this.autocomplete || undefined}
              minLength={this.minLength}
              pattern={this.pattern}
              maxLength={this.maxLength}
              aria-labelledby={this.label ? `${this.inputId}-label` : undefined}
              aria-describedby={describedBy || undefined}
              aria-invalid={this.invalid || this.errorText ? 'true' : 'false'}
              onInput={this.onInput}
            />
            {showActions ? (
              <div class="actions" part="actions">
                {canShowClear ? (
                  <button type="button" class="action-button" part="clear-button" aria-label="Clear value" onClick={this.clearValue}>
                    ×
                  </button>
                ) : null}
                {canShowReveal ? (
                  <button
                    type="button"
                    class="action-button"
                    part="reveal-button"
                    aria-label={this.passwordVisible ? 'Hide password' : 'Show password'}
                    onClick={() => (this.passwordVisible = !this.passwordVisible)}
                  >
                    {this.passwordVisible ? 'Hide' : 'Show'}
                  </button>
                ) : null}
              </div>
            ) : null}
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
