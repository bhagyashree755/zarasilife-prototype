import { FormEvent } from "react";
import { useNavigate } from "react-router-dom";

type SignupFormProps = {
  id: string;
  eyebrow?: string;
  heading: string;
  body: string;
  buttonLabel: string;
};

/**
 * BEEHIIV: this prototype does not submit the address anywhere.
 * In the Lovable build, replace handleSubmit with either
 * the beehiiv embed for the Zarasi Life publication, or a server-side
 * call to the beehiiv subscriptions API.
 * Never put a beehiiv API key in this client.
 */
export function SignupForm({
  id,
  eyebrow = "Zarasi Life",
  heading,
  body,
  buttonLabel,
}: SignupFormProps) {
  const navigate = useNavigate();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // BEEHIIV: swap this navigation for the embed or API call. Send nothing from here.
    navigate("/subscribe/thanks");
  }

  return (
    <form
      id={id}
      onSubmit={handleSubmit}
      method="post"
      action="#signup"
      className="border border-[color:var(--zd-line)] bg-ivory px-5 py-8 sm:px-8 sm:py-10"
      noValidate={false}
    >
      <p className="text-[0.66rem] uppercase tracking-[0.28em] text-gold">{eyebrow}</p>
      <h2 className="mt-3 font-serif text-3xl leading-tight tracking-[-0.02em] text-plum sm:text-4xl">
        {heading}
      </h2>
      <p className="mt-4 max-w-xl text-[0.98rem] leading-relaxed text-muted">{body}</p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <label className="sr-only" htmlFor={`${id}-email`}>
          Email address
        </label>
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          required
          autoComplete="email"
          inputMode="email"
          placeholder="you@store.com"
          className="w-full border-b border-[color:var(--zd-line)] bg-transparent px-1 py-3 text-base text-ink placeholder:text-muted/70 focus:outline-none focus-visible:outline-none"
        />
        <button
          type="submit"
          className="shrink-0 bg-plum px-6 py-4 text-center text-[0.7rem] uppercase tracking-[0.22em] text-cream transition-opacity hover:opacity-85 sm:px-8 sm:tracking-[0.26em]"
        >
          {buttonLabel}
        </button>
      </div>
      <p className="mt-4 text-xs leading-relaxed text-muted">
        Practical product and store-growth ideas, one a week. This prototype does not send or
        store your address.
      </p>
    </form>
  );
}
