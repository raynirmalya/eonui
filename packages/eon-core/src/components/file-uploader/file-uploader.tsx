import { syncField } from '../shared/form';
import { AttachInternals, Component, Event, EventEmitter, h, Host, Prop, State } from '@stencil/core';
import { createId } from '@eonui/utils';

export type FileTransport = (file: File, signal: AbortSignal, progress: (percentage: number) => void) => Promise<void>;

interface UploadItem {
  file: File;
  id: string;
  name: string;
  size: string;
  progress: number;
  status: 'selected' | 'uploading' | 'uploaded' | 'error';
}

@Component({
  tag: 'eon-file-uploader',
  styleUrls: ['file-uploader.scss', '../shared/field.css'],
  formAssociated: true,
  shadow: true
})
export class EonFileUploader {
  @AttachInternals() internals!: ElementInternals;
  @Prop({ reflect: true }) name = '';
  formResetCallback() { this.clearAll(); this.syncSubmission(); }
  private syncSubmission() {
    syncField(this.internals, this, this.files.map(item => item.file));
  }
  componentDidRender() { this.syncSubmission(); }
  @Prop() label = '';
  @Prop() accept = '';
  @Prop() multiple = false;
  @Prop() disabled = false;
  @Prop() required = false;
  @Prop() invalid = false;
  @Prop() helpText = '';
  @Prop() errorText = '';
  @Prop() uploadMode: 'manual' | 'instant' = 'manual';
  @Prop() dropzone = true;
  @Prop() maxFiles = 0;
  @Prop() maxFileSize = 0;
  @Prop() showFileList = true;
  @Prop() browseText = 'Select files';
  @Prop() dropzoneHint = 'Or drag files here';
  @Prop() uploadButtonText = 'Upload selected files';
  @Prop() clearButtonText = 'Clear all';
  @Prop() emptyStateText = 'No files selected yet.';

  @State() files: UploadItem[] = [];
  @State() dragActive = false;
  @State() validationMessage = '';
  @State() runtimeMessage = '';

  @Event() eonChange: EventEmitter<{ files: string[] }>;
  @Event() eonUpload: EventEmitter<{ files: string[] }>;
  @Event() eonReject: EventEmitter<{ files: string[]; reason: string }>;

  private inputId = createId('eon-file-uploader');
  private inputEl?: HTMLInputElement;
  /** Set a transport in JavaScript to opt into actual transfers. */
  @Prop() uploadFile?: FileTransport;
  private transfers = new Map<string, AbortController>();

  disconnectedCallback() {
    this.abortTransfers();
  }

  private fileSizeLabel(size: number): string {
    if (size >= 1000 * 1000) {
      return `${(size / (1000 * 1000)).toFixed(1)} MB`;
    }

    if (size >= 1000) {
      return `${Math.round(size / 1000)} KB`;
    }

    return `${size} B`;
  }

  private abortTransfers() {
    for (const task of this.transfers.values()) task.abort();
    this.transfers.clear();
  }

  private abortTransfer(id: string) {
    this.transfers.get(id)?.abort();
    this.transfers.delete(id);
  }

  private clearInputValue() {
    if (this.inputEl) {
      this.inputEl.value = '';
    }
  }

  private acceptsFile(file: File): boolean {
    if (!this.accept.trim()) {
      return true;
    }

    const acceptedTokens = this.accept
      .split(',')
      .map((token) => token.trim().toLowerCase())
      .filter(Boolean);
    const fileName = file.name.toLowerCase();
    const extension = fileName.includes('.') ? fileName.slice(fileName.lastIndexOf('.')) : '';
    const mime = file.type.toLowerCase();

    return acceptedTokens.some((token) => {
      if (token === '*/*') {
        return true;
      }

      if (token.startsWith('.')) {
        return extension === token;
      }

      if (token.endsWith('/*')) {
        return mime.startsWith(token.slice(0, -1));
      }

      return mime === token;
    });
  }

  private createUploadItem(file: File, index: number): UploadItem {
    return {
      id: `${file.name}-${file.lastModified}-${file.size}-${Date.now()}-${index}`,
      file,
      name: file.name,
      size: this.fileSizeLabel(file.size),
      progress: 0,
      status: 'selected'
    };
  }

  private statusLabel(status: UploadItem['status']): string {
    if (status === 'uploaded') {
      return 'Uploaded';
    }

    if (status === 'uploading') {
      return 'Uploading';
    }

    if (status === 'error') {
      return 'Error';
    }

    return 'Selected';
  }

  private describeSelection(count: number, verb: 'selected' | 'accepted' | 'uploaded') {
    return `${count} file${count === 1 ? '' : 's'} ${verb}.`;
  }

  private syncFiles(fileList: FileList | null) {
    if (!fileList) {
      return;
    }

    if (this.disabled) return;
    let acceptedFiles = Array.from(fileList);
    this.clearInputValue();
    const currentFiles = this.multiple ? [...this.files] : [];
    let rejectionMessage = '';

    const reject = (files: File[], reason: string) => {
      if (!files.length) {
        return;
      }

      rejectionMessage = rejectionMessage || reason;
      this.eonReject.emit({ files: files.map((file) => file.name), reason });
    };

    if (!this.multiple && acceptedFiles.length > 1) {
      reject(acceptedFiles.slice(1), 'Only one file can be selected for this field.');
      acceptedFiles = acceptedFiles.slice(0, 1);
    }

    const rejectedByAccept = acceptedFiles.filter((file) => !this.acceptsFile(file));
    reject(
      rejectedByAccept,
      this.accept
        ? `Only files matching ${this.accept} can be selected here.`
        : 'One or more files are not accepted for this field.'
    );
    acceptedFiles = acceptedFiles.filter((file) => this.acceptsFile(file));

    if (this.maxFileSize > 0) {
      const rejectedBySize = acceptedFiles.filter((file) => file.size > this.maxFileSize);
      reject(rejectedBySize, `Each file must be ${this.fileSizeLabel(this.maxFileSize)} or smaller.`);
      acceptedFiles = acceptedFiles.filter((file) => file.size <= this.maxFileSize);
    }

    if (this.maxFiles > 0) {
      const availableSlots = Math.max(this.maxFiles - currentFiles.length, 0);
      if (acceptedFiles.length > availableSlots) {
        reject(acceptedFiles.slice(availableSlots), `You can add up to ${this.maxFiles} file${this.maxFiles === 1 ? '' : 's'} here.`);
        acceptedFiles = acceptedFiles.slice(0, availableSlots);
      }
    }

    const nextFiles = acceptedFiles.map((file, index) => this.createUploadItem(file, index));

    if (!nextFiles.length) {
      this.validationMessage = rejectionMessage;
      this.runtimeMessage = rejectionMessage || this.runtimeMessage;
      return;
    }

    if (!this.multiple) this.abortTransfers();
    this.files = this.multiple ? [...currentFiles, ...nextFiles] : nextFiles;
    this.validationMessage = rejectionMessage;
    this.runtimeMessage = rejectionMessage
      ? `${this.describeSelection(nextFiles.length, 'accepted')} Review the error message for skipped files.`
      : this.describeSelection(nextFiles.length, this.uploadMode === 'instant' ? 'accepted' : 'selected');
    this.eonChange.emit({ files: this.files.map((file) => file.name) });

    if (this.uploadMode === 'instant' && this.uploadFile) this.uploadAll();
  }

  private async upload(id: string) {
    const item = this.files.find(file => file.id === id);
    if (!item || !this.uploadFile) return;
    const controller = new AbortController();
    this.transfers.set(id, controller);
    const update = (progress: number, status: UploadItem['status']) => {
      if (controller.signal.aborted) return;
      this.files = this.files.map(f => f.id === id ? {...f, progress, status} : f);
    };
    try {
      await this.uploadFile(item.file, controller.signal, percent => {
        if (Number.isFinite(percent) && this.transfers.get(id) === controller)
          update(Math.max(0, Math.min(99, Math.round(percent))), 'uploading');
      });
      if (controller.signal.aborted) return;
      update(100, 'uploaded');
      if (this.files.every(f => f.status === 'uploaded')) {
        this.runtimeMessage = this.describeSelection(this.files.length, 'uploaded');
        this.eonUpload.emit({files: this.files.map(f => f.name)});
      }
    } catch {
      if (!controller.signal.aborted) {
        update(0, 'error');
        this.runtimeMessage = 'Upload failed. Retry or remove the file.';
      }
    } finally {
      this.transfers.delete(id);
    }
  }

  private removeFile(id: string) {
    this.abortTransfer(id);
    this.files = this.files.filter((file) => file.id !== id);
    this.runtimeMessage = this.files.length ? `${this.files.length} file${this.files.length === 1 ? '' : 's'} remaining.` : 'All files cleared.';
    this.eonChange.emit({ files: this.files.map((file) => file.name) });
  }

  private uploadAll() {
    if (!this.uploadFile || this.disabled) return;
    const pendingIds = this.files.filter((file) => file.status === 'selected' || file.status === 'error').map((file) => file.id);
    if (!pendingIds.length) {
      return;
    }

    this.files = this.files.map((file) =>
      pendingIds.includes(file.id)
        ? {
            ...file,
            progress: 0,
            status: 'uploading'
          }
        : file
    );
    this.runtimeMessage = `Uploading ${pendingIds.length} file${pendingIds.length === 1 ? '' : 's'}.`;
    pendingIds.forEach((id) => void this.upload(id));
  }

  private clearAll() {
    this.abortTransfers();
    this.files = [];
    this.validationMessage = '';
    this.runtimeMessage = 'All selected files were removed.';
    this.clearInputValue();
    this.eonChange.emit({ files: [] });
  }

  render() {
    const hasSelectedFiles = this.files.some((file) => file.status === 'selected' || file.status === 'error');
    const hasFiles = this.files.length > 0;
    const errorMessage =
      this.invalid && this.errorText
        ? this.errorText
        : this.validationMessage || (this.invalid ? this.errorText || 'Please review the selected files.' : '');
    const helpMessage = errorMessage ? '' : this.helpText;
    const describedBy = [helpMessage ? `${this.inputId}-help` : '', errorMessage ? `${this.inputId}-error` : '', this.runtimeMessage ? `${this.inputId}-status` : '']
      .filter(Boolean)
      .join(' ') || undefined;

    return (
      <Host>
        <div class="uploader" part="base">
          {this.label ? (
            <div class="field-head">
              <span class="label" id={`${this.inputId}-label`}>
                {this.label}
              </span>
              {this.required ? <span class="required" aria-hidden="true">*</span> : null}
            </div>
          ) : null}
          <label
            class={{ dropzone: true, active: this.dragActive, disabled: this.disabled, invalid: !!errorMessage }}
            part="dropzone"
            onDragOver={(event) => {
              if (!this.dropzone || this.disabled) {
                return;
              }
              event.preventDefault();
              this.dragActive = true;
            }}
            onDragLeave={() => (this.dragActive = false)}
            onDrop={(event) => {
              if (!this.dropzone || this.disabled) {
                return;
              }
              event.preventDefault();
              this.dragActive = false;
              this.syncFiles(event.dataTransfer?.files ?? null);
            }}
          >
            <input
              id={this.inputId}
              type="file"
              accept={this.accept || undefined}
              multiple={this.multiple}
              disabled={this.disabled}
              required={this.required}
              aria-labelledby={this.label ? `${this.inputId}-label` : undefined}
              aria-describedby={describedBy}
              aria-invalid={errorMessage ? 'true' : 'false'}
              ref={(element) => (this.inputEl = element as HTMLInputElement)}
              onInput={(event) => this.syncFiles((event.target as HTMLInputElement).files)}
            />
            <div class="drop-content">
              <span class="browse-chip">{this.browseText}</span>
              <strong>{this.dropzone ? 'Drop files here or browse from your device' : 'Choose files from your device'}</strong>
              <span>{this.dropzone ? this.dropzoneHint : 'Browse from your device to add attachments.'}</span>
              <div class="constraints">
                {this.accept ? <span>Accepted: {this.accept}</span> : null}
                {this.maxFiles > 0 ? <span>Up to {this.maxFiles} file{this.maxFiles === 1 ? '' : 's'}</span> : null}
                {this.maxFileSize > 0 ? <span>Max {this.fileSizeLabel(this.maxFileSize)}</span> : null}
              </div>
            </div>
          </label>
          {!hasFiles ? <div class="empty-state">{this.emptyStateText}</div> : null}
          {this.showFileList && hasFiles ? (
            <div class="file-list" part="list">
              {this.files.map((file) => (
                <div class="file-item" part="item">
                  <div class="meta">
                    <strong>{file.name}</strong>
                    <span>{file.size}</span>
                  </div>
                  <div class="progress-shell">
                    <div class="progress" style={{ width: `${file.progress}%` }}></div>
                  </div>
                  <div class="status-row">
                    <span class={`status ${file.status}`}>{this.statusLabel(file.status)}</span>
                    <button type="button" class="button secondary" disabled={this.disabled} onClick={() => this.removeFile(file.id)}>
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : null}
          {hasFiles ? (
            <div class="actions">
              {this.uploadFile && (this.uploadMode === 'manual' || this.files.some(f => f.status === 'error')) ? (
                <button type="button" class="button primary" part="upload-button" disabled={!hasSelectedFiles || this.disabled} onClick={() => this.uploadAll()}>
                  {this.uploadButtonText}
                </button>
              ) : null}
              <button type="button" class="button secondary" disabled={this.disabled} onClick={() => this.clearAll()}>
                {this.clearButtonText}
              </button>
            </div>
          ) : null}
          {helpMessage ? (
            <div class="assistive help" id={`${this.inputId}-help`} part="help">
              {helpMessage}
            </div>
          ) : null}
          {errorMessage ? (
            <div class="assistive error" id={`${this.inputId}-error`} part="error">
              {errorMessage}
            </div>
          ) : null}
          {this.runtimeMessage ? (
            <div class="assistive status" id={`${this.inputId}-status`} aria-live="polite">
              {this.runtimeMessage}
            </div>
          ) : null}
        </div>
      </Host>
    );
  }
}
