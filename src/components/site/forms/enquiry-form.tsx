"use client";

import * as React from "react";
import { sendEnquiry } from "@/app/actions/forms";
import {
  ChoiceField,
  ConsentField,
  SelectField,
  TextField,
  Trap,
} from "@/components/site/forms/fields";
import { PrivacyLine, Sent, Submit } from "@/components/site/forms/result";
import { useLeadForm } from "@/components/site/forms/use-lead-form";
import { CLASS_OPTIONS, PLAN_OPTIONS, STAGE_OPTIONS, TRACK_OPTIONS } from "@/lib/leads";

const LINKABLE = {
  stage: STAGE_OPTIONS,
  class: CLASS_OPTIONS,
  track: TRACK_OPTIONS,
  plan: PLAN_OPTIONS,
};

/**
 * The one form that sells.
 *
 * The easy questions come first and the phone number comes after them, because
 * a person who has said who they are and what they want has already started.
 * "Not sure yet" is a real answer to both dropdowns and the default for both:
 * the point of writing to us is that you do not have to know.
 */
export function EnquiryForm() {
  const { state, pending, value, set, field, formProps } = useLeadForm(sendEnquiry, LINKABLE);
  const isParent = value("stage") === "school";

  if (state.status === "sent") {
    return (
      <Sent title="Got it.">
        <p>
          Your message is with us. A person reads it and replies on WhatsApp, at
          the number you gave.
        </p>
        <p>
          Pay nobody before you have your dates, your teacher, your total and the
          refund terms in writing.
        </p>
      </Sent>
    );
  }

  return (
    <form {...formProps} className="relative grid gap-[clamp(1.5rem,3.5vw,2.25rem)]">
      <ChoiceField {...field("stage")} label="Where are you right now?" options={STAGE_OPTIONS} />

      {isParent ? (
        <SelectField
          {...field("class")}
          label="Which class is your child in?"
          options={CLASS_OPTIONS}
          placeholder="Choose a class"
        />
      ) : null}

      <div className="grid gap-[inherit] sm:grid-cols-2 sm:gap-5">
        <SelectField
          {...field("track", "not-sure")}
          label={isParent ? "What would they like to learn?" : "What do you want to learn?"}
          options={TRACK_OPTIONS}
        />
        <SelectField {...field("plan", "not-sure")} label="Which plan?" options={PLAN_OPTIONS} />
      </div>

      <TextField
        {...field("name")}
        label={isParent ? "Your name" : "Name"}
        hint={isParent ? "Yours, not your child's. We do not need their name." : undefined}
        autoComplete="name"
        autoCapitalize="words"
        maxLength={80}
      />

      <TextField
        {...field("phone")}
        label="WhatsApp number"
        hint="This is where we reply."
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        maxLength={30}
      />

      <TextField
        {...field("email")}
        label="Email"
        optional
        type="email"
        inputMode="email"
        autoComplete="email"
        maxLength={120}
      />

      <TextField
        {...field("message")}
        label="What do you want to be able to do?"
        hint="One line is enough. The more specific it is, the better our answer."
        optional
        multiline
        maxLength={1500}
      />

      <Trap />

      <ConsentField
        checked={value("consent") === "yes"}
        onChange={(checked) => set("consent")(checked ? "yes" : "")}
        error={state.errors.consent}
      >
        I am 18 or older, and you can contact me about this by WhatsApp, phone or
        email. Under 18? Ask a parent to fill this in.
      </ConsentField>

      <Submit pending={pending} failed={state.status === "failed"}>
        Send
      </Submit>

      <PrivacyLine />
    </form>
  );
}
