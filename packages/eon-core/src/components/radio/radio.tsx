import { syncField } from '../shared/form';
import { AttachInternals, Element, Component, Event, EventEmitter, h, Host, Prop } from '@stencil/core';
import { createId } from '@eonui/utils';

@Component({
  tag: 'eon-radio',
  styleUrls: ['radio.scss', '../shared/field.css'],
  formAssociated: true,
  shadow: true
})
export class EonRadio {
  private static instances = new WeakMap<Element, EonRadio>();
  connectedCallback(){ EonRadio.instances.set(this.host,this); }
  disconnectedCallback(){
    EonRadio.instances.delete(this.host);
    queueMicrotask(()=>this.syncSubmission());
  }
  private peers(){
    if(!this.name || !this.internals?.form) return [this];
    return Array.from(this.internals.form.elements)
      .map(el=>EonRadio.instances.get(el))
      .filter((item):item is EonRadio=>!!item && item.name===this.name);
  }
  @AttachInternals() internals!: ElementInternals;
  private initialField?: ReturnType<EonRadio['fieldSnapshot']>;
  private fieldSnapshot() { return { checked: this.checked }; }
  formResetCallback() {
    if (this.initialField) Object.assign(this, this.initialField);
    this.syncSubmission();
  }
  private syncSubmission() {
    this.initialField ??= this.fieldSnapshot();
    const peers=this.peers();
    const selected=peers.some(item=>item.checked && !item.disabled);
    for(const item of peers){
      const {name,disabled,readOnly,invalid,errorText}=item;
      syncField(item.internals,{name,disabled,readOnly,invalid,errorText,required:item.required&&!selected},item.checked?[item.value||'on']:[]);
    }
  }
  componentDidRender() { this.syncSubmission(); }
  @Element() host!: HTMLElement;
  @Prop() label = '';
  @Prop({ mutable: true, reflect: true }) checked = false;
  @Prop({ reflect: true }) name = '';
  @Prop() value = '';
  @Prop() disabled = false;
  @Prop() readOnly = false;
  @Prop() required = false;
  @Prop() invalid = false;
  @Prop() helpText = '';
  @Prop() errorText = '';

  @Event() eonChange: EventEmitter<{ checked: boolean; value: string }>;
  private fieldId = createId('eon-radio');

  private onChange = (event: Event) => {
    const input = event.target as HTMLInputElement;
    if (this.readOnly) {
      input.checked = this.checked;
      event.preventDefault();
      return;
    }

    this.checked = input.checked;
    if (this.checked && this.name && this.internals.form) {
      for (const element of Array.from(this.internals.form.elements)) {
        if (element.localName === 'eon-radio' && element !== this.host && element.getAttribute('name') === this.name) {
          (element as HTMLElement & { checked: boolean }).checked = false;
        }
      }
    }
    this.syncSubmission();
    this.eonChange.emit({ checked: input.checked, value: this.value });
  };

  private get descriptionId(): string | undefined {
    if (this.invalid && this.errorText) {
      return `${this.fieldId}-error`;
    }

    if (this.helpText) {
      return `${this.fieldId}-help`;
    }

    return undefined;
  }

  render() {
    return (
      <Host>
        <div class={{ field: true, invalid: this.invalid, readonly: this.readOnly }} part="base">
          <label class="radio" part="control">
            <input
              type="radio"
              name={this.name}
              value={this.value}
              checked={this.checked}
              disabled={this.disabled}
              aria-invalid={this.invalid ? 'true' : 'false'}
              aria-required={this.required ? 'true' : undefined}
              aria-readonly={this.readOnly ? 'true' : undefined}
              aria-describedby={this.descriptionId}
              onKeyDown={event=>{
                if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(event.key))return;
                const group=this.peers().filter(item=>!item.disabled && !item.readOnly);
                if(group.length<2 || this.readOnly)return;
                event.preventDefault();
                const step=['ArrowLeft','ArrowUp'].includes(event.key)?-1:1;
                const next=group[(group.indexOf(this)+step+group.length)%group.length].host.shadowRoot?.querySelector('input');
                next?.focus();
                next?.click();
              }}
              onChange={this.onChange}
            />
            <span class="indicator" part="indicator" aria-hidden="true" />
            <span part="label" class="label">
              <slot>{this.label}</slot>
              {this.required ? <span class="required-indicator" aria-hidden="true">*</span> : null}
            </span>
          </label>
          {this.invalid && this.errorText ? (
            <div class="message error" id={`${this.fieldId}-error`} part="error">
              {this.errorText}
            </div>
          ) : this.helpText ? (
            <div class="message help" id={`${this.fieldId}-help`} part="help">
              {this.helpText}
            </div>
          ) : null}
        </div>
      </Host>
    );
  }
}
