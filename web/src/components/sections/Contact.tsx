import { Check, Copy, MessageCircle } from 'lucide-react';
import { type FormEvent, useState } from 'react';

import { profile } from '../../content';
import { useLanguage } from '../../context/LanguageContext';
import { Section } from '../layout/Section';
import { Button, ButtonLink } from '../ui/Button';
import { SectionHeading } from '../ui/SectionHeading';

type FormStatus = 'idle' | 'sending' | 'success' | 'mailto' | 'error';
type Field = 'name' | 'email' | 'message';

const fields: Field[] = ['name', 'email', 'message'];
const sendsDirectly = Boolean(profile.web3formsAccessKey);

export function Contact() {
  const { copy } = useLanguage();
  const t = copy.contact.form;
  const [status, setStatus] = useState<FormStatus>('idle');
  const [invalid, setInvalid] = useState<Field[]>([]);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'sending') return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const value = (name: string) => String(data.get(name) ?? '').trim();
    const [name, email, message] = fields.map(value) as [string, string, string];

    const missing = fields.filter((field) =>
      field === 'email' ? !/^\S+@\S+\.\S+$/.test(email) : !value(field),
    );
    setInvalid(missing);
    if (missing[0]) {
      setStatus('idle');
      form.querySelector<HTMLElement>(`[name="${missing[0]}"]`)?.focus();
      return;
    }

    if (!sendsDirectly) {
      // We cannot know whether the message was sent, so the text stays in the form.
      const subject = encodeURIComponent(`Portfolio message from ${name}`);
      const body = encodeURIComponent(`${message}\n\n${name}\n${email}`);
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      setStatus('mailto');
      return;
    }

    setStatus('sending');
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: profile.web3formsAccessKey,
          name,
          email,
          message,
          subject: `Portfolio message from ${name}`,
          // Hidden field: people leave it empty, and Web3Forms drops messages where bots tick it.
          botcheck: data.get('botcheck') !== null,
        }),
      });
      const result = (await response.json()) as { success?: boolean };
      if (!result.success) throw new Error('Message rejected');
      setStatus('success');
      form.reset();
    } catch {
      setStatus('error');
    }
  };

  const onInput = (event: FormEvent<HTMLFormElement>) => {
    const { name } = event.target as HTMLInputElement;
    setInvalid((current) => (current.includes(name as Field) ? current.filter((f) => f !== name) : current));
    if (status !== 'sending') setStatus('idle');
  };

  const statusMessage = {
    idle: '',
    sending: '',
    success: t.success,
    mailto: t.successMailto,
    error: t.error,
  }[status];

  return (
    <Section id="contact" ariaLabel={copy.contact.title}>
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-14">
        <div>
          <SectionHeading title={copy.contact.headline} subtitle={copy.contact.description} />
          <div className="-mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 md:-mt-6">
            <a
              href={`mailto:${profile.email}`}
              className="break-all text-lg font-semibold underline decoration-seat decoration-4 underline-offset-8"
              dir="ltr"
            >
              {profile.email}
            </a>
            <CopyEmail />
          </div>
          {profile.whatsapp ? (
            <ButtonLink
              href={`https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(copy.contact.whatsappText)}`}
              variant="secondary"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6"
            >
              <MessageCircle className="size-4" aria-hidden />
              {copy.contact.whatsapp}
            </ButtonLink>
          ) : null}
          <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-medium text-accent">
            <a className="underline underline-offset-4" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a className="underline underline-offset-4" href={profile.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </p>
          <p className="mt-4 text-text-secondary">{copy.contact.location}</p>
        </div>

        <form onSubmit={onSubmit} onInput={onInput} noValidate className="rounded-2xl bg-bg-card p-6 sm:p-8">
          <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} aria-hidden />
          <div className="flex flex-col gap-5">
            {fields.map((field) => (
              <ContactField
                key={field}
                name={field}
                label={t[field]}
                error={invalid.includes(field) ? t.errors[field] : undefined}
              />
            ))}
          </div>
          <Button type="submit" className="mt-6 w-full" disabled={status === 'sending'}>
            {status === 'sending' ? t.sending : sendsDirectly ? t.send : t.openEmailApp}
          </Button>
          {sendsDirectly ? null : <p className="mt-3 text-sm text-text-secondary">{t.mailtoNote}</p>}
          <p
            role="status"
            className={`mt-3 text-sm font-medium empty:hidden ${status === 'error' ? 'text-stop' : 'text-go'}`}
          >
            {statusMessage}
          </p>
        </form>
      </div>
    </Section>
  );
}

function CopyEmail() {
  const { copy } = useLanguage();
  const [copied, setCopied] = useState(false);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      /* Clipboard blocked: the address is visible next to the button. */
    }
  };

  return (
    <button
      type="button"
      onClick={onCopy}
      className="inline-flex min-h-11 items-center gap-2 rounded-md px-3 text-sm font-medium transition-colors hover:bg-bg-muted"
    >
      {copied ? <Check className="size-4 text-go" aria-hidden /> : <Copy className="size-4" aria-hidden />}
      <span aria-live="polite">{copied ? copy.contact.copied : copy.contact.copyEmail}</span>
    </button>
  );
}

function ContactField({ name, label, error }: { name: Field; label: string; error?: string }) {
  const id = `contact-${name}`;
  const shared = {
    id,
    name,
    required: true,
    'aria-invalid': Boolean(error),
    'aria-describedby': error ? `${id}-error` : undefined,
    className:
      'mt-1.5 w-full rounded-md border border-text-secondary/60 bg-bg-primary px-3 py-2.5 aria-[invalid=true]:border-stop',
  };

  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
      </label>
      {name === 'message' ? (
        <textarea {...shared} rows={5} />
      ) : (
        <input {...shared} type={name === 'email' ? 'email' : 'text'} autoComplete={name} />
      )}
      {error ? (
        <p id={`${id}-error`} className="mt-1 text-sm font-medium text-stop">
          {error}
        </p>
      ) : null}
    </div>
  );
}
