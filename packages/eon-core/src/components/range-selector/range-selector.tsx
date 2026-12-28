import { syncField } from '../shared/form';
import { AttachInternals, Component, Element, Event, EventEmitter, Prop, State, h, Host } from '@stencil/core';
import { clamp } from '@eonui/utils';

interface RangeSelectorTick {
  value: number;
  label: string;
}

function parseTicks(value: string, min: number, max: number, format: 'number' | 'currency' | 'label'): RangeSelectorTick[] {
  if (!value.trim()) {
    const step = (max - min) / 5;
    return new Array(6).fill(null).map((_, index) => {
      const next = Math.round(min + step * index);
      return {
        value: next,
        label: format === 'currency' ? new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(next) : new Intl.NumberFormat('en-US').format(next)
      };
    });
  }

  return value
    .split(';')
    .map((entry) => entry.trim())
    .filter(Boolean)
    .map((entry) => {
      const [rawValue, label] = entry.split('|').map((part) => part.trim());
      return {
        value: Number(rawValue),
        label: label || rawValue
      };
    });
}

@Component({
  tag: 'eon-range-selector',
  styleUrls: ['range-selector.scss', '../shared/field.css'],
  formAssociated: true,
  shadow: true
})
export class EonRangeSelector {
  @AttachInternals() internals!: ElementInternals;
  @Prop({ reflect: true }) name = '';
  @Prop() required = false;
  @Prop() invalid = false;
  @Prop() errorText = '';
  private initialField?: ReturnType<EonRangeSelector['fieldSnapshot']>;
  private fieldSnapshot() { return { start: this.start, end: this.end }; }
  formResetCallback() {
    if (this.initialField) Object.assign(this, this.initialField);
    this.syncSubmission();
  }
  private syncSubmission() {
    this.initialField ??= this.fieldSnapshot();
    syncField(this.internals, this, [this.start, this.end], this.start > this.end ? 'Check the range order.' : '');
  }
  componentDidRender() { this.syncSubmission(); }
  @Element() host!: HTMLElement;
  @Prop() heading = 'Select range';
  @Prop({ mutable: true }) start = 40000;
  @Prop({ mutable: true }) end = 80000;
  @Prop() min = 15000;
  @Prop() max = 150000;
  @Prop() ticks = '';
  @Prop() format: 'number' | 'currency' | 'label' = 'currency';
  @Prop() step = 1000;
  @Prop() minRange = 0;
  @Prop() maxRange = 0;
  @Prop() disabled = false;
  @Prop() readOnly = false;
  @Prop() showTicks = true;
  @Prop() showValueLabels = true;

  @State() activeHandle: '' | 'start' | 'end' = '';

  @Event() eonChange: EventEmitter<{ start: number; end: number }>;

  private track?: HTMLDivElement;

  private get tickList(): RangeSelectorTick[] {
    return parseTicks(this.ticks, this.min, this.max, this.format);
  }

  private valueToPercent(value: number): number {
    if (this.max <= this.min) return 0;
    return ((value - this.min) / (this.max - this.min)) * 100;
  }

  private pointerToValue(clientX: number): number {
    const rect = this.track?.getBoundingClientRect();
    if (!rect) {
      return this.start;
    }

    const ratio = clamp((clientX - rect.left) / rect.width, 0, 1);
    const raw = this.min + ratio * (this.max - this.min);
    const step = this.step > 0 ? this.step : 1;
    return this.min + Math.round((raw - this.min) / step) * step;
  }

  private formatValue(value: number): string {
    if (this.format === 'currency') {
      return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);
    }
    return new Intl.NumberFormat('en-US').format(value);
  }

  private commit(nextStart: number, nextEnd: number) {
    const minGap = Math.max(0, this.minRange);
    const maxGap = Math.max(0, this.maxRange);
    if (this.activeHandle === 'start') {
      this.start = clamp(nextStart, maxGap ? Math.max(this.min, this.end-maxGap) : this.min, this.end-minGap);
    } else {
      this.end = clamp(nextEnd, this.start+minGap, maxGap ? Math.min(this.max,this.start+maxGap) : this.max);
    }
    this.eonChange.emit({ start: this.start, end: this.end });
  }

  private onPointerMove = (event: PointerEvent) => {
    if (!this.activeHandle) {
      return;
    }

    const nextValue = this.pointerToValue(event.clientX);
    if (this.activeHandle === 'start') {
      this.commit(Math.min(nextValue, this.end), this.end);
      return;
    }

    this.commit(this.start, Math.max(nextValue, this.start));
  };

  private stopDragging = () => {
    this.activeHandle = '';
    window.removeEventListener('pointermove', this.onPointerMove);
    window.removeEventListener('pointerup', this.stopDragging);
  };

  private startDragging(handle: 'start' | 'end') {
    if (this.disabled || this.readOnly) {
      return;
    }
    this.activeHandle = handle;
    window.addEventListener('pointermove', this.onPointerMove);
    window.addEventListener('pointerup', this.stopDragging);
  }

  private nudge(handle: 'start' | 'end', amount: number) {
    if (this.disabled || this.readOnly) {
      return;
    }
    this.activeHandle = handle;
    if (handle === 'start') {
      this.commit(this.start + amount, this.end);
    } else {
      this.commit(this.start, this.end + amount);
    }
    this.activeHandle = '';
  }

  disconnectedCallback() { this.stopDragging(); }

  private handleKey(event: KeyboardEvent, handle: 'start'|'end') {
    const step = this.step > 0 ? this.step : 1;
    const delta: Record<string,number> = {
      ArrowLeft:-step, ArrowDown:-step, ArrowRight:step, ArrowUp:step,
      PageDown:-step*10, PageUp:step*10, Home:this.min-this[handle], End:this.max-this[handle]
    };
    if (!(event.key in delta)) return;
    event.preventDefault();
    this.nudge(handle,delta[event.key]);
  }

  render() {
    return (
      <Host>
        <div class={{ selector: true, disabled: this.disabled, readonly: this.readOnly }} part="base">
          <div class="header" part="header">
            <div>
              <strong>{this.heading}</strong>
              <span>{this.formatValue(this.start)} - {this.formatValue(this.end)}</span>
            </div>
          </div>
          <div class="track-shell">
            <div class="track" part="track" ref={(element) => (this.track = element as HTMLDivElement)}>
              <div class="rail"></div>
              <div class="selection" style={{ left: `${this.valueToPercent(this.start)}%`, width: `${this.valueToPercent(this.end) - this.valueToPercent(this.start)}%` }}></div>
              <button
                type="button"
                class={{handle:true,'near-start':this.valueToPercent(this.start)<13,'near-end':this.valueToPercent(this.start)>87}}
                part="start-handle"
                style={{ left: `${this.valueToPercent(this.start)}%` }}
                role="slider" aria-label="Range start"
                aria-valuenow={this.start} aria-valuetext={this.formatValue(this.start)}
                aria-valuemin={this.min} aria-valuemax={this.end}
                disabled={this.disabled}
                onPointerDown={() => this.startDragging('start')}
                onKeyDown={event=>this.handleKey(event,'start')}
              >
                {this.showValueLabels ? <span>{this.formatValue(this.start)}</span> : null}
              </button>
              <button
                type="button"
                class={{handle:true,'near-start':this.valueToPercent(this.end)<13,'near-end':this.valueToPercent(this.end)>87}}
                part="end-handle"
                style={{ left: `${this.valueToPercent(this.end)}%` }}
                role="slider" aria-label="Range end"
                aria-valuenow={this.end} aria-valuetext={this.formatValue(this.end)}
                aria-valuemin={this.start} aria-valuemax={this.max}
                disabled={this.disabled}
                onPointerDown={() => this.startDragging('end')}
                onKeyDown={event=>this.handleKey(event,'end')}
              >
                {this.showValueLabels ? <span>{this.formatValue(this.end)}</span> : null}
              </button>
            </div>
            {this.showTicks ? (
              <div class="ticks" part="ticks">
                {this.tickList.map((tick) => (
                  <div class="tick" style={{ left: `${this.valueToPercent(tick.value)}%` }}>
                    <span class="tick-mark"></span>
                    <span class="tick-label">{tick.label}</span>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
          {this.errorText ? <small part="error-text" role="alert">{this.errorText}</small> : null}
        </div>
      </Host>
    );
  }
}
