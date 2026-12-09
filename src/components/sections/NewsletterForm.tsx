"use client";

import { useState, type FormEvent } from "react";

/** Footer signup. Wire handleSubmit to the newsletter service (Mailchimp, Brevo, or an API route). */
export function NewsletterForm() {
  const [done, setDone] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // TODO: POST new FormData(e.currentTarget).get("email") to the newsletter endpoint.
    setDone(true);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mb-8 flex flex-col gap-6 border-b border-maroon-800 pb-8 sm:mb-12 sm:pb-12 lg:flex-row lg:items-center lg:justify-between"
    >
      <div className="lg:flex-[1_1_420px]">
        <p className="m-0 text-[20px] font-black uppercase leading-[26px] text-white sm:text-[24px] sm:leading-[30px]">
          Stay Connected with Back to Ruhuna
        </p>
        <p className="m-0 mt-2 max-w-[520px] text-[14px] leading-[22px]">
          Receive updates on our fundraising programmes, approved projects, alumni activities, annual gatherings and the
          impact we create together.
        </p>
      </div>
      {done ? (
        <p role="status" className="m-0 text-base font-semibold text-white lg:flex-[1_1_380px]">
          Thank you. You&rsquo;re on the list.
        </p>
      ) : (
        <div className="flex flex-col gap-2.5 sm:flex-row sm:gap-2 sm:rounded-lg sm:border sm:border-maroon-700 sm:p-1.5 lg:flex-[1_1_380px]">
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="newsletter-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="Enter your email address"
            className="min-h-[52px] w-full min-w-0 flex-1 rounded-md border border-maroon-700 bg-transparent px-4 text-base text-white placeholder:text-on-maroon-dim sm:min-h-11 sm:border-0"
          />
          <button
            type="submit"
            className="min-h-[52px] cursor-pointer rounded-md border-[1.5px] border-gold-500 bg-transparent px-6 text-[13px] font-bold uppercase tracking-[0.12em] text-gold-500 transition-colors hover:bg-gold-500 hover:text-maroon-900 sm:min-h-11 sm:rounded"
          >
            Subscribe
          </button>
        </div>
      )}
    </form>
  );
}
