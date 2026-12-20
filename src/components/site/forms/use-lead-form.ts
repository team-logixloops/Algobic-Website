"use client";

import * as React from "react";
import { IDLE, type FormState } from "@/lib/leads";

const noSubscription = () => () => {};

/**
 * The behaviour both forms share.
 *
 * Values live in state, so a failed send never empties what somebody typed on
 * a phone keyboard. Links elsewhere on the site can fill a field in advance
 * (`/contact?plan=seen`); anything the person has touched outranks the link.
 *
 * The form keeps `action`, so it still submits before JavaScript arrives.
 * Once it has, the same action is called from `onSubmit` instead, because
 * React resets a form's fields after an `action` completes.
 */
export function useLeadForm(
  action: (previous: FormState, form: FormData) => Promise<FormState>,
  /** Fields a link may fill in, with the values each is allowed to take. */
  linkable: Readonly<Record<string, readonly { value: string }[]>> = {}
) {
  const [state, submit, pending] = React.useActionState(action, IDLE);
  const [typed, setTyped] = React.useState<Record<string, string>>({});
  const ref = React.useRef<HTMLFormElement>(null);

  /* The page is static, so the query string only exists in the browser. */
  const search = React.useSyncExternalStore(
    noSubscription,
    () => window.location.search,
    () => ""
  );

  const scripted = React.useSyncExternalStore(
    noSubscription,
    () => true,
    () => false
  );

  function value(name: string, fallback = ""): string {
    if (name in typed) return typed[name];
    const linked = new URLSearchParams(search).get(name);
    return linked && linkable[name]?.some((option) => option.value === linked) ? linked : fallback;
  }

  const set = (name: string) => (next: string) =>
    setTyped((current) => ({ ...current, [name]: next }));

  /* After a refused send, take the person to the first thing to fix. */
  React.useEffect(() => {
    if (state.status !== "invalid") return;
    ref.current?.querySelector<HTMLElement>("[aria-invalid], fieldset:has([id$='-error']) input")?.focus();
  }, [state]);

  return {
    state,
    pending,
    value,
    set,
    field: (name: string, fallback?: string) => ({
      name,
      value: value(name, fallback),
      onChange: set(name),
      error: state.errors[name],
    }),
    formProps: {
      ref,
      /* The browser's own check names one field at a time, in a bubble that
         closes. Ours marks all of them, in place. It needs a script to show, so
         the browser keeps the job until one has loaded. */
      noValidate: scripted,
      action: submit,
      onSubmit: (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        React.startTransition(() => submit(form));
      },
    },
  };
}
