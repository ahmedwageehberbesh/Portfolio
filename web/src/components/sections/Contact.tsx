import { Mail, Send } from 'lucide-react';
import { type FormEvent, useState } from 'react';

import { profile } from '../../content';
import { useLanguage } from '../../context/LanguageContext';
import { Section } from '../layout/Section';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../ui/Reveal';
import { Button } from '../ui/Button';
import { IconGithub, IconLinkedin } from '../ui/SocialIcons';

type FormStatus = 'idle' | 'sending' | 'success' | 'mailto' | 'error' | 'setup';

export function Contact() {
  const { copy } = useLanguage();
  const [status, setStatus] = useState<FormStatus>('idle');

  const canSendViaApi = Boolean(profile.web3formsAccessKey);
  const canSendViaMailto = Boolean(profile.email);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') ?? '').trim();
    const from = String(data.get('email') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();

    if (!name || !from || !message) return;

    if (canSendViaApi) {
      setStatus('sending');
      try {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: profile.web3formsAccessKey,
            name,
            email: from,
            message,
            subject: `Portfolio — ${name}`,
          }),
        });
        const result = (await response.json()) as { success?: boolean };
        if (result.success) {
          setStatus('success');
          form.reset();
        } else {
          setStatus('error');
        }
      } catch {
        setStatus('error');
      }
      return;
    }

    if (canSendViaMailto) {
      const subject = encodeURIComponent(`Portfolio contact — ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${from}\n\n${message}`);
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      setStatus('mailto');
      form.reset();
      return;
    }

    setStatus('setup');
  };

  const links = [
    { href: profile.email ? `mailto:${profile.email}` : '', icon: Mail, label: copy.contact.emailLabel },
    { href: profile.linkedin, icon: IconLinkedin, label: 'LinkedIn' },
    { href: profile.github, icon: IconGithub, label: 'GitHub' },
  ].filter((l) => l.href);

  const statusMessage =
    status === 'success'
      ? copy.contact.form.success
      : status === 'mailto'
        ? copy.contact.form.successMailto
        : status === 'error'
        ? copy.contact.form.error
        : status === 'setup'
          ? copy.contact.form.setupHint
          : null;

  return (
    <Section id="contact" className="border-t border-border bg-bg-muted" ariaLabel={copy.contact.title}>
      <SectionHeading
        title={copy.contact.headline}
        subtitle={copy.contact.description}
        align="center"
      />

      <Reveal className="mx-auto w-full max-w-lg">
        <form
          onSubmit={onSubmit}
          className="rounded-xl border border-border bg-bg-card p-6 md:p-8"
        >
          <ContactField
            id="contact-name"
            label={copy.contact.form.name}
            name="name"
            required
            autoComplete="name"
          />
          <ContactField
            id="contact-email"
            label={copy.contact.form.email}
            name="email"
            type="email"
            required
            autoComplete="email"
          />
          <ContactField
            id="contact-message"
            label={copy.contact.form.message}
            name="message"
            as="textarea"
            required
          />
          <Button
            type="submit"
            className="mt-1 w-full"
            disabled={status === 'sending'}
          >
            <Send className="size-4" aria-hidden />
            {status === 'sending' ? copy.contact.form.sending : copy.contact.form.send}
          </Button>
          {statusMessage ? (
            <p
              className={`mt-4 text-sm leading-relaxed ${status === 'error' || status === 'setup' ? 'text-amber-600 dark:text-amber-400' : 'text-text-secondary'}`}
              role="status"
            >
              {statusMessage}
            </p>
          ) : null}
        </form>
      </Reveal>

      {links.length > 0 ? (
        <Reveal delay={0.06} className="mx-auto mt-10 flex max-w-lg flex-col items-center gap-3">
          <h3 className="text-sm font-semibold text-text-primary">{copy.contact.title}</h3>
          <ul className="flex flex-wrap justify-center gap-4">
            {links.map(({ href, icon: Icon, label }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith('mailto') ? undefined : '_blank'}
                  rel={href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                  className="inline-flex items-center gap-2 text-sm text-text-secondary transition-colors hover:text-text-primary"
                >
                  <Icon className="size-4 text-accent" aria-hidden />
                  <span>{href.startsWith('mailto') ? profile.email : label}</span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      ) : null}
    </Section>
  );
}

function ContactField({
  id,
  label,
  name,
  type = 'text',
  as,
  required,
  autoComplete,
}: {
  id: string;
  label: string;
  name: string;
  type?: string;
  as?: 'textarea';
  required?: boolean;
  autoComplete?: string;
}) {
  const className =
    'mt-1.5 w-full rounded-lg border border-border bg-bg-muted px-3 py-2.5 text-text-primary placeholder:text-text-secondary/60 focus-visible:border-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-accent';

  return (
    <div className="mb-4">
      <label htmlFor={id} className="text-sm font-medium text-text-primary">
        {label}
      </label>
      {as === 'textarea' ? (
        <textarea
          id={id}
          name={name}
          rows={5}
          required={required}
          className={className}
          autoComplete={autoComplete}
        />
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          required={required}
          className={className}
          autoComplete={autoComplete}
        />
      )}
    </div>
  );
}