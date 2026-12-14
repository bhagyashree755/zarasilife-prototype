import { FormEvent, useState } from "react";

const EXAMPLES = [
  {
    name: "Meera S.",
    role: "Store owner",
    body: "I ran the phone test. The shipping fee showed up on the last step. That 40% line stopped being abstract.",
  },
  {
    name: "Arjun K.",
    role: "Product",
    body: "Guest checkout is the one I am taking to our next backlog review. We still force an account.",
  },
  {
    name: "Leela P.",
    role: "Reviewer",
    body: "Useful that the India cash-on-delivery note is framed as a hypothesis, not a US number pasted onto every store.",
  },
];

export function Comments() {
  const [note, setNote] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Example only. Nothing is posted. Final tool is undecided: Hyvor Talk, or comments built into the site.
    setNote("This is a prototype. The comment stayed in your browser and was not posted.");
  }

  return (
    <section aria-labelledby="comments-title" className="mt-16 border-t border-[color:var(--zd-line)] pt-12">
      <p className="text-[0.66rem] uppercase tracking-[0.28em] text-gold">Discussion</p>
      <h2
        id="comments-title"
        className="mt-3 font-serif text-3xl tracking-[-0.02em] text-plum sm:text-4xl"
      >
        Comments
      </h2>
      <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">
        Example comments, for the layout only. They are not from readers. The live comments tool
        is still undecided: Hyvor Talk, or comments built into the site.
      </p>
      <ol className="mt-8 space-y-4">
        {EXAMPLES.map((comment) => (
          <li key={comment.name} className="border border-[color:var(--zd-line)] bg-ivory p-5">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="font-medium text-ink">{comment.name}</span>
              <span className="text-xs uppercase tracking-[0.16em] text-muted">{comment.role}</span>
              <span className="border border-gold/60 px-2 py-0.5 text-[0.62rem] uppercase tracking-[0.18em] text-gold">
                Example
              </span>
            </div>
            <p className="mt-3 leading-relaxed text-ink">{comment.body}</p>
          </li>
        ))}
      </ol>
      <form onSubmit={onSubmit} method="post" action="#comments" className="mt-8">
        <label htmlFor="comment-body" className="text-[0.66rem] uppercase tracking-[0.28em] text-muted">
          Add a comment
        </label>
        <textarea
          id="comment-body"
          name="comment"
          required
          rows={4}
          placeholder="Write an example comment"
          className="mt-3 w-full resize-y border border-[color:var(--zd-line)] bg-transparent px-3 py-3 text-base text-ink focus:outline-none"
        />
        <button
          type="submit"
          className="mt-4 border border-plum px-6 py-3 text-[0.7rem] uppercase tracking-[0.22em] text-plum transition-colors hover:bg-cream"
        >
          Post comment
        </button>
        {note ? (
          <p className="mt-4 text-sm text-plum" role="status">
            {note}
          </p>
        ) : null}
      </form>
    </section>
  );
}
