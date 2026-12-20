"use client";

import * as React from "react";
import { applyAsAmbassador } from "@/app/actions/forms";
import { ConsentField, SelectField, TextField, Trap } from "@/components/site/forms/fields";
import { PrivacyLine, Sent, Submit } from "@/components/site/forms/result";
import { useLeadForm } from "@/components/site/forms/use-lead-form";
import { YEAR_OPTIONS } from "@/lib/leads";

/** The first word, capped: a name is a headline here, not a data field. */
function firstName(name: string): string {
  return name.trim().split(/\s+/)[0]?.slice(0, 14) ?? "";
}

/**
 * Your name, with the slash on it.
 *
 * The whole programme is "put a slash on your name", so the form does it while
 * you type. It is the one moment on this page a person might screenshot.
 */
function NameWithSlash({ name, detail }: { name: string; detail: string }) {
  return (
    <div
      aria-hidden="true"
      className="ground-flip overflow-hidden bg-background px-[clamp(1.125rem,3vw,2rem)] py-[clamp(1.5rem,4vw,2.5rem)] text-foreground"
    >
      <p
        className={`font-display leading-none font-bold tracking-[-0.03em] whitespace-nowrap ${
          name.length > 8
            ? "text-[clamp(1.5rem,6.2vw,3rem)]"
            : "text-[clamp(2.25rem,9.5vw,4.5rem)]"
        } ${name ? "" : "text-muted"}`}
      >
        {name || "You"}
        <span className="text-accent">\</span>
      </p>
      <p className="mt-3 truncate font-mono text-data text-muted">{detail}</p>
    </div>
  );
}

export function AmbassadorForm() {
  const { state, pending, value, set, field, formProps } = useLeadForm(applyAsAmbassador);
  const name = firstName(value("name"));
  const college = value("college").trim();

  if (state.status === "sent") {
    return (
      <Sent
        title={
          <>
            {name}
            <span aria-hidden="true" className="text-accent">
              \
            </span>
          </>
        }
      >
        <p>
          Your application is in. A person reads every one and replies on
          WhatsApp, whichever way it goes.
        </p>
        <p>
          If it is a yes, the full reward list comes to you in writing before you
          do any work.
        </p>
      </Sent>
    );
  }

  return (
    <form {...formProps} className="relative grid gap-[clamp(1.5rem,3.5vw,2.25rem)]">
      <NameWithSlash name={name} detail={`Ambassador, ${college || "your campus"}`} />

      <TextField
        {...field("name")}
        label="Name"
        autoComplete="name"
        autoCapitalize="words"
        maxLength={80}
      />

      <div className="grid gap-[inherit] sm:grid-cols-2 sm:gap-5">
        <TextField
          {...field("college")}
          label="College"
          autoComplete="organization"
          maxLength={140}
        />
        <TextField {...field("city")} label="City" autoComplete="address-level2" maxLength={60} />
      </div>

      <SelectField {...field("year")} label="Year" options={YEAR_OPTIONS} placeholder="Choose your year" />

      <div className="grid gap-[inherit] sm:grid-cols-2 sm:gap-5">
        <TextField
          {...field("phone")}
          label="WhatsApp number"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          maxLength={30}
        />
        <TextField
          {...field("email")}
          label="Email"
          type="email"
          inputMode="email"
          autoComplete="email"
          maxLength={120}
        />
      </div>

      <TextField
        {...field("plan")}
        label="What would you do in your first week?"
        hint="This is the answer we read first. Be specific: which group, which room, which people."
        multiline
        maxLength={1500}
      />

      <TextField
        {...field("profile")}
        label="Instagram or LinkedIn"
        hint="A link or a handle. A small following is fine."
        optional
        autoCapitalize="none"
        maxLength={200}
      />

      <Trap />

      <ConsentField
        checked={value("consent") === "yes"}
        onChange={(checked) => set("consent")(checked ? "yes" : "")}
        error={state.errors.consent}
      >
        I am 18 or older, and you can contact me about this by WhatsApp, phone or
        email.
      </ConsentField>

      <Submit pending={pending} failed={state.status === "failed"}>
        Apply
      </Submit>

      <PrivacyLine />
    </form>
  );
}
