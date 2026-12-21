import { useState, type SubmitEvent } from "react";

const FORM_ENDPOINT = "https://formspree.io/f/mrpkygba";

function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error" | "rate-limit">("idle");

  const [emailError, setEmailError] = useState("");

  const isSending = status === "sending";

  // Validate the email using the browser's built-in validation
  function validateEmail(input: HTMLInputElement) {
    if (input.validity.valueMissing) {
      return "Please enter your email address.";
    }

    if (input.validity.typeMismatch) {
      return "Please enter a valid email address, e.g. you@domain.com.";
    }

    return "";
  }

  // Submit the form to Formspree
  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isSending) return;

    const form = event.currentTarget;

    setStatus("sending");

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        body: new FormData(form),
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        form.reset();
        setEmailError("");
        setStatus("success");
      } else if (response.status === 429) {
        setStatus("rate-limit");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-x-10">
        {/* Name */}
        <div className="flex flex-col gap-1">
          <label htmlFor="contact-name" className="text-xs font-semibold uppercase text-navy">
            Name <span className="normal-case font-normal text-charcoal">(required)</span>
          </label>
          <input id="contact-name" className="h-10 w-full rounded-md border border-input-border bg-white px-3 text-sm text-charcoal placeholder:text-input-placeholder focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze" name="name" type="text" autoComplete="name" placeholder="Your name" required />
        </div>

        {/* Email */}
        <div className="flex flex-col gap-1">
          <label htmlFor="contact-email" className="text-xs font-semibold uppercase text-navy">
            Email <span className="normal-case font-normal text-charcoal">(required)</span>
          </label>
          <input
            id="contact-email"
            className="h-10 w-full rounded-md border border-input-border bg-white px-3 text-sm text-charcoal placeholder:text-input-placeholder focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@domain.com"
            required
            aria-invalid={emailError !== ""}
            aria-describedby={emailError ? "contact-email-error" : undefined}
            onBlur={(event) => {
              setEmailError(validateEmail(event.currentTarget));
            }}
            onChange={() => {
              if (emailError) {
                setEmailError("");
              }
            }}
          />

          {emailError && (
            <p id="contact-email-error" role="alert" className="text-xs text-form-error">
              {emailError}
            </p>
          )}
        </div>
      </div>

      {/* Message */}
      <div className="mt-6 flex flex-col gap-1">
        <label htmlFor="contact-message" className="text-xs font-semibold uppercase text-navy">
          Message <span className="normal-case font-normal text-charcoal">(required)</span>
        </label>

        <textarea id="contact-message" className="w-full rounded-md border border-input-border bg-white p-3 text-sm text-charcoal placeholder:text-input-placeholder focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze" name="message" rows={4} placeholder="Type your message here..." required />
      </div>

      {/* Send Message */}
      <button type="submit" disabled={isSending} className="mt-6 inline-flex min-h-11 items-center justify-center rounded-md bg-navy px-4 py-2.5 text-sm font-medium text-ivory transition-colors hover:bg-navy/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze disabled:cursor-not-allowed disabled:opacity-60">
        {isSending ? "Sending..." : "Send Message"}
      </button>

      {/* Submission feedback */}
      {status === "success" && (
        <p role="status" className="mt-4 text-sm text-navy">
          Thank you! Your message has been sent successfully.
        </p>
      )}

      {status === "error" && (
        <p role="alert" className="mt-4 text-sm text-form-error">
          Your message could not be sent. Please try again.
        </p>
      )}

      {status === "rate-limit" && (
        <p role="alert" className="mt-4 text-sm text-form-error">
          Too many messages have been submitted recently. Please wait a little before trying again.
        </p>
      )}
    </form>
  );
}

export default ContactForm;
