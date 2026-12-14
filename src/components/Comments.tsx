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
    <section aria-labelledby="comments-title" className="mt-16 border-t border-line pt-12">
      <h2 id="comments-title" className="display text-4xl md:text-5xl">
        Comments
      </h2>
      <p className="reading mt-4 max-w-measure">
        Example comments, for the layout only. They are not from readers. The live comments tool is still undecided:
        Hyvor Talk, or comments built into the site.
      </p>
      <ol className="mt-8 space-y-4">
        {EXAMPLES.map((comment) => (
          <li key={comment.name} className="card p-5">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="font-semibold text-ink">{comment.name}</span>
              <span className="text-sm text-muted">{comment.role}</span>
              <span className="border border-line px-2 py-1 text-sm font-semibold text-ink">Example</span>
            </div>
            <p className="reading mt-3">{comment.body}</p>
          </li>
        ))}
      </ol>
      <form onSubmit={onSubmit} method="post" action="#comments" className="mt-8">
        <label htmlFor="comment-body" className="text-sm font-semibold text-ink">
          Add a comment
        </label>
        <textarea
          id="comment-body"
          name="comment"
          required
          rows={4}
          placeholder="Write an example comment"
          className="field mt-2 resize-y"
        />
        <button type="submit" className="btn btn-quiet mt-4">
          Post comment
        </button>
        {note ? (
          <p className="mt-4 text-base text-ink" role="status">
            {note}
          </p>
        ) : null}
      </form>
    </section>
  );
}
