'use client';

import { useState } from 'react';
import { site } from '@/lib/site';

const field = 'mt-2 w-full rounded-lg border border-[var(--muted)] bg-transparent px-3 py-2 text-base font-normal';

export function InterviewForm() {
  const [name, setName] = useState('');
  const [story, setStory] = useState('');
  const [status, setStatus] = useState('');
  const body = ['Hi Ian,', 'I’d like to share my story in an interview.', story.trim(), name.trim()].join('\n\n');
  const address = site.author.email;

  return (
    <section id="interview" aria-labelledby="interview-title" className="mt-16 scroll-mt-28 border-t border-[var(--line)] pt-10">
      <h2 id="interview-title" className="font-display text-3xl font-semibold">Request an interview</h2>
      <p className="mt-4 leading-relaxed">
        Is there a dive you still think about? Maybe you called it off, got back in the
        water after a scare, or helped a buddy through a difficult moment. I’d love to hear from you.
      </p>
      <p className="mt-3">
        Email me at <a className="underline underline-offset-4" href={`mailto:${address}`}>{address}</a> or use this form to start a draft.
      </p>
      <form className="mt-7 space-y-5" onChange={() => setStatus('')} onSubmit={event => {
        event.preventDefault();
        if (!name.trim() || !story.trim()) {
          setStatus('Please enter a name and a few words about your story.');
          return;
        }
        setStatus('Send the draft in your email app. If it didn’t open, copy your message and email it to ' + address + '.');
        window.location.href = `mailto:${address}?subject=Anxious%20Diver%20interview%20request&body=${encodeURIComponent(body.replace(/\n/g, '\r\n'))}`;
      }}>
        <label className="block font-medium">
          Name or nickname
          <input className={field} required maxLength={60} autoComplete="nickname" value={name} onChange={e => setName(e.target.value)} />
        </label>
        <label className="block font-medium">
          What would you like to talk about?
          <textarea className={field} required rows={5} maxLength={500} value={story} onChange={e => setStory(e.target.value)} aria-describedby="story-hint" />
        </label>
        <p id="story-hint" className="text-sm text-[color:var(--muted)]">
          A few sentences are enough. Please leave out private medical details and other people’s names.
          You’ll review and send the message in your email app.
        </p>
        <div className="flex flex-wrap items-center gap-5">
          <button type="submit" className="rounded-full bg-[var(--fg)] px-5 py-3 font-medium text-[color:var(--bg)]">Open email draft →</button>
          <button type="button" className="underline underline-offset-4" onClick={async () => {
            if (!name.trim() || !story.trim()) {
              setStatus('Please enter a name and a few words about your story.');
              return;
            }
            try {
              await navigator.clipboard.writeText(body);
              setStatus('Copied. Paste the message into an email to ' + address + ' and send it.');
            } catch {
              setStatus('Select your story above and copy it manually into an email to ' + address + '.');
            }
          }}>Copy message</button>
        </div>
        <p role="status" className="text-sm">{status}</p>
      </form>
    </section>
  );
}
