import * as React from "react";
import { TRAP_FIELD, type Option } from "@/lib/leads";

/**
 * Form controls, all built to the same five rules.
 *
 * Label above the field and always visible, never a placeholder standing in
 * for one. One column. 48px tall. 16px type, because iOS zooms the whole page
 * when a smaller field takes focus. An error sits under its own field, says how
 * to fix it, and is tied to the control with `aria-describedby`.
 *
 * `scroll-mt` is the sticky header plus the label and hint, so a field that is
 * given focus after a refused send arrives with its question still in view.
 *
 * Borders are `--muted`, not `--line`: the edge of a control has to clear 3:1
 * against the page, and `--line` is a hairline that does not.
 */

const CONTROL =
  "block w-full min-h-12 scroll-mt-44 rounded-none border bg-background px-3.5 py-2.5 text-base text-foreground outline-offset-2";

function border(error?: string) {
  return error ? "border-accent-ink border-2" : "border-muted";
}

type Base = {
  name: string;
  label: string;
  hint?: string;
  error?: string;
  optional?: boolean;
};

function describedBy({ name, hint, error }: Pick<Base, "name" | "hint" | "error">) {
  return [hint && `${name}-hint`, error && `${name}-error`].filter(Boolean).join(" ") || undefined;
}

function LabelText({ label, optional }: { label: string; optional?: boolean }) {
  return (
    <>
      {label}
      {optional ? <span className="font-normal text-muted"> (optional)</span> : null}
    </>
  );
}

function Hint({ name, children }: { name: string; children?: React.ReactNode }) {
  return children ? (
    <p id={`${name}-hint`} className="mt-1 text-[0.875rem] leading-relaxed text-muted">
      {children}
    </p>
  ) : null;
}

function FieldError({ name, children }: { name: string; children?: string }) {
  return children ? (
    <p id={`${name}-error`} className="mt-1.5 text-[0.875rem] leading-relaxed font-medium text-accent-ink">
      {children}
    </p>
  ) : null;
}

const LABEL = "block text-[0.9375rem] font-semibold text-foreground";

export function TextField({
  value,
  onChange,
  multiline = false,
  ...props
}: Base & {
  value: string;
  onChange: (value: string) => void;
  multiline?: boolean;
} & Pick<
    React.InputHTMLAttributes<HTMLInputElement>,
    "type" | "inputMode" | "autoComplete" | "maxLength" | "autoCapitalize"
  >) {
  const { name, label, hint, error, optional, ...input } = props;
  const shared = {
    id: name,
    name,
    value,
    required: !optional,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy(props),
    className: `${CONTROL} ${border(error)} mt-2`,
  };

  return (
    <div>
      <label htmlFor={name} className={LABEL}>
        <LabelText label={label} optional={optional} />
      </label>
      <Hint name={name}>{hint}</Hint>
      {multiline ? (
        <textarea
          {...shared}
          rows={4}
          maxLength={input.maxLength}
          onChange={(event) => onChange(event.target.value)}
        />
      ) : (
        <input {...shared} {...input} onChange={(event) => onChange(event.target.value)} />
      )}
      <FieldError name={name}>{error}</FieldError>
    </div>
  );
}

export function SelectField({
  value,
  onChange,
  options,
  placeholder,
  ...props
}: Base & {
  value: string;
  onChange: (value: string) => void;
  options: readonly Option[];
  /** Shown first and not choosable. Leave out when the first option is real. */
  placeholder?: string;
}) {
  const { name, label, hint, error, optional } = props;
  return (
    <div>
      <label htmlFor={name} className={LABEL}>
        <LabelText label={label} optional={optional} />
      </label>
      <Hint name={name}>{hint}</Hint>
      <div className="relative mt-2">
        <select
          id={name}
          name={name}
          value={value}
          required={!optional}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(props)}
          onChange={(event) => onChange(event.target.value)}
          className={`${CONTROL} ${border(error)} appearance-none pr-10`}
        >
          {placeholder ? (
            <option value="" disabled>
              {placeholder}
            </option>
          ) : null}
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <svg
          aria-hidden="true"
          viewBox="0 0 12 8"
          className="pointer-events-none absolute top-1/2 right-3.5 h-2 w-3 -translate-y-1/2 text-muted"
        >
          <path d="M1 1.5 6 6.5l5-5" fill="none" stroke="currentColor" strokeWidth="1.75" />
        </svg>
      </div>
      <FieldError name={name}>{error}</FieldError>
    </div>
  );
}

/** Few choices, all worth seeing at once: radios drawn as full-size targets. */
export function ChoiceField({
  value,
  onChange,
  options,
  ...props
}: Base & {
  value: string;
  onChange: (value: string) => void;
  options: readonly Option[];
}) {
  const { name, label, hint, error } = props;
  return (
    <fieldset aria-describedby={describedBy(props)}>
      <legend className={LABEL}>{label}</legend>
      <Hint name={name}>{hint}</Hint>
      <div className="mt-2 grid gap-2 sm:grid-cols-2">
        {options.map((option) => (
          <label
            key={option.value}
            className={`flex min-h-12 cursor-pointer items-center gap-3 border px-3.5 py-2.5 text-[0.9375rem] leading-snug text-foreground has-checked:border-foreground has-checked:bg-surface has-checked:font-semibold has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent-ink ${border(error)}`}
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
              required
              className="size-4 shrink-0 scroll-mt-44 accent-(--accent-ink) outline-none"
            />
            {option.label}
          </label>
        ))}
      </div>
      <FieldError name={name}>{error}</FieldError>
    </fieldset>
  );
}

export function ConsentField({
  checked,
  onChange,
  error,
  children,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="flex cursor-pointer items-start gap-3 py-1 text-[0.9375rem] leading-relaxed text-foreground">
        <input
          type="checkbox"
          name="consent"
          value="yes"
          required
          checked={checked}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "consent-error" : undefined}
          onChange={(event) => onChange(event.target.checked)}
          className="mt-0.5 size-5 shrink-0 scroll-mt-32 accent-(--accent-ink)"
        />
        <span>{children}</span>
      </label>
      <FieldError name="consent">{error}</FieldError>
    </div>
  );
}

/** Off screen and out of the tab order. People never meet it, form bots fill it. */
export function Trap() {
  return (
    <div aria-hidden="true" className="absolute -left-[999rem] h-px w-px overflow-hidden">
      <label>
        Leave this empty
        <input type="text" name={TRAP_FIELD} tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}
