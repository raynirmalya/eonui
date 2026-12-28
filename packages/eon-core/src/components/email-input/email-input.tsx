import { Component, h, Host, Prop } from '@stencil/core';

@Component({
  tag: 'eon-email-input',
  styleUrl: 'email-input.scss',
  shadow: true
})
export class EonEmailInput {
  @Prop() name: string = '';
  @Prop() label: string = '';
  @Prop() placeholder: string = '';
  @Prop() value: string = '';
  @Prop() disabled: boolean = false;
  @Prop() readOnly: boolean = false;
  @Prop() required: boolean = false;
  @Prop() invalid: boolean = false;
  @Prop() helpText: string = '';
  @Prop() errorText: string = '';
  @Prop() ariaLabel: string = '';
  @Prop() autocomplete: string = 'email';
  @Prop() pattern: string = '';
  @Prop() minLength: number = 0;
  @Prop() maxLength: number = 0;
  @Prop() size: number = 0;

  render() {
    return (
      <Host>
        <div class="control">
          <label class="label">
            {this.label}
          </label>
          <div class="input-wrapper">
            <input
              class="input"
              type="email"
              name={this.name}
              value={this.value}
              placeholder={this.placeholder}
              disabled={this.disabled}
              readOnly={this.readOnly}
              required={this.required}
              aria-label={this.ariaLabel || this.label}
              aria-describedby={this.helpText ? `${this.name}-help` : ''}
              aria-invalid={this.invalid ? 'true' : 'false'}
              autocomplete={this.autocomplete}
              pattern={this.pattern}
              minLength={this.minLength}
              maxLength={this.maxLength}
              size={this.size}
            />
          </div>
          {this.helpText && (
            <p class="help-text" id={`${this.name}-help`}>
              {this.helpText}
            </p>
          )}
          {this.invalid && this.errorText && (
            <p class="error-text">{this.errorText}</p>
          )}
        </div>
      </Host>
    );
  }
}
