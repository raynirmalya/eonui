// Repeated names preserve multi-selection order, range endpoints and file data.
type Entry = string | number | File | null | undefined;
interface Field {
  name: string;
  disabled: boolean;
  required: boolean;
  invalid: boolean;
  readOnly?: boolean;
  errorText?: string;
}
export function syncField(
  internals: ElementInternals,
  field: Field,
  entries: Entry[],
  constraint = "",
) {
  if (!internals?.setFormValue) return;
  const data = new FormData();
  const missing = !entries.length || entries.some((v) => v == null || v === "");
  for (const value of entries) {
    if (field.name && value != null)
      data.append(
        field.name,
        typeof value === "number" ? String(value) : value,
      );
  }
  internals.setFormValue(field.disabled || !entries.length ? null : data);
  const anchor =
    internals.shadowRoot?.querySelector<HTMLElement>(
      'input:not([type="hidden"],:disabled,[hidden]), textarea, select, [contenteditable], button:not(:disabled), [tabindex="0"]',
    ) ?? undefined;
  if (field.disabled || field.readOnly) internals.setValidity({});
  else if (field.invalid || field.errorText || constraint)
    internals.setValidity(
      { customError: true },
      field.errorText || constraint || "Check this value.",
      anchor,
    );
  else if (field.required && missing)
    internals.setValidity(
      { valueMissing: true },
      "Complete this field.",
      anchor,
    );
  else internals.setValidity({});
}
