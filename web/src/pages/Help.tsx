import { useState } from 'react';
import Page from '../components/Page';
import { email } from '../lib/links';
import { paint } from '../lib/plates';

export default function Help({ title }: { title: string }) {
  const [label, setLabel] = useState('Copy');

  const copy = () => {
    navigator.clipboard.writeText(email).then(() => setLabel('Copied'), () => setLabel('Could not copy'));
    setTimeout(() => setLabel('Copy'), 2000);
  };

  return (
    <Page className="bg-blue" plate={paint.Green} title={title} note="A direct line to the developer. No bots.">
      <h2 className="text-3xl lg:text-4xl">Write to us</h2>
      <p className="mt-4 max-w-[60ch] text-xl">Questions, bugs and ideas all go to one address. Say which iPhone you have and what you tapped, and we can help sooner.</p>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <a href={`mailto:${email}`} className="button-now break-all max-sm:text-base">{email}</a>
        <button type="button" className="button-dark min-w-32" onClick={copy} aria-live="polite">{label}</button>
      </div>
    </Page>
  );
}
