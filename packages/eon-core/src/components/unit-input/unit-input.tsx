import { Component, h, Host, Prop } from '@stencil/core';

@Component({
  tag: 'eon-unit-input',
  styleUrl: 'unit-input.scss',
  shadow: true
})
export class EonUnitInput {
  @Prop() name: string = '';
  @Prop() label: string = '';
  @Prop() placeholder: string = '';
  @Prop() value: number = 0;
  @Prop() disabled: boolean = false;
  @Prop() readOnly: boolean = false;
  @Prop() required: boolean = false;
  @Prop() invalid: boolean = false;
  @Prop() helpText: string = '';
  @Prop() errorText: string = '';
  @Prop() ariaLabel: string = '';
  @Prop() unit: string = '';
  @Prop() min: number = 0;
  @Prop() max: number = 100;
  @Prop() step: number = 1;
  @Prop() showUnit: boolean = true;
  @Prop() showButtons: boolean = true;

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
              type="number"
              name={this.name}
              value={this.value}
              placeholder={this.placeholder}
              disabled={this.disabled}
              readOnly={this.readOnly}
              required={this.required}
              aria-label={this.ariaLabel || this.label}
              aria-describedby={this.helpText ? `${this.name}-help` : ''}
              aria-invalid={this.invalid ? 'true' : 'false'}
              min={this.min}
              max={this.max}
              step={this.step}
            />
            {this.showUnit && this.unit && (
              <span class="unit">{this.unit}</span>
            )}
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
