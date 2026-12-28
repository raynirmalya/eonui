import { Component, h, Host, Prop } from '@stencil/core';

@Component({
  tag: 'eon-query-builder',
  styleUrl: 'query-builder.scss',
  shadow: true
})
export class EonQueryBuilder {
  @Prop() name: string = '';
  @Prop() label: string = '';
  @Prop() value: string = '';
  @Prop() disabled: boolean = false;
  @Prop() readOnly: boolean = false;
  @Prop() required: boolean = false;
  @Prop() invalid: boolean = false;
  @Prop() helpText: string = '';
  @Prop() errorText: string = '';
  @Prop() ariaLabel: string = '';
  @Prop() fields: string = '';
  @Prop() rules: string = '';
  @Prop() showOperators: boolean = true;
  @Prop() showAndOr: boolean = true;
  @Prop() maxDepth: number = 3;
  @Prop() showClearButton: boolean = true;
  @Prop() clearLabel: string = 'Clear';

  render() {
    return (
      <Host>
        <div class="control">
          <label class="label">
            {this.label}
          </label>
          <div class="query-builder">
            <slot />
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
