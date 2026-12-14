import { FormEvent, ReactNode } from "react";
import { useNavigate } from "react-router-dom";

type SignupFormProps = {
  id: string;
  heading: string;
  body: string;
  buttonLabel: string;
  children?: ReactNode;
};

/**
 * BEEHIIV: this prototype does not submit the address anywhere.
 * In the Lovable build, replace handleSubmit with either
 * the beehiiv embed for the Zarasi Life publication, or a server-side
 * call to the beehiiv subscriptions API.
 * Never put a beehiiv API key in this client.
 */
export function SignupForm({ id, heading, body, buttonLabel, children }: SignupFormProps) {
  const navigate = useNavigate();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // BEEHIIV: swap this navigation for the embed or API call. Send nothing from here.
    navigate("/subscribe/thanks");
  }

  return (
    <form id={id} onSubmit={handleSubmit} method="post" action="#signup" className="card px-5 py-8 sm:px-8 sm:py-10">
      <p className="kicker">Newsletter</p>
      <h2 className="display mt-3 text-4xl md:text-5xl">{heading}</h2>
      <p className="reading mt-4 max-w-measure">{body}</p>
      {children}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="min-w-0 flex-1">
          <label className="mb-2 block text-sm font-semibold text-ink" htmlFor={`${id}-email`}>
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
            className="field"
          />
        </div>
        <button type="submit" className="btn sm:mb-0">
          {buttonLabel}
        </button>
      </div>
      <p className="mt-4 text-sm leading-6 text-muted">
        Practical product and store-growth ideas, one a week. This prototype does not send or store your address.
      </p>
    </form>
  );
}
