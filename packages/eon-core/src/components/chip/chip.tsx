import { Component, Event, EventEmitter, State, h, Host, Prop } from '@stencil/core';

@Component({
  tag: 'eon-chip',
  styleUrls: ['chip.scss', '../shared/field.css'],
  shadow: true
})
export class EonChip {
  @Prop() removable = false;

  @Prop() disabled = false;
  @Prop() removeLabel = 'Remove';
  @State() removed = false;
  @Event({ cancelable: true }) eonRemove: EventEmitter<void>;

  render() {
    if (this.removed) return <Host hidden />;
    return (
      <Host>
        <span class="chip" part="base">
          <slot />
          {this.removable ? (
            <button type="button" part="remove-button" aria-label={this.removeLabel} disabled={this.disabled}
              onClick={() => { if (!this.eonRemove.emit().defaultPrevented) this.removed = true; }}>
              ×
            </button>
          ) : null}
        </span>
      </Host>
    );
  }
}

