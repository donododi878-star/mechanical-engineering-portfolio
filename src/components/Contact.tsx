import React, { useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { portfolioData } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export const Contact: React.FC = () => {
  const { lang, t } = useLanguage();
  const { contact, ui } = portfolioData;
  const { info } = contact;

  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(ui.form.topicOptions[0].value);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [deliveryState, setDeliveryState] = useState<
    | null
    | { mode: 'api' }
    | { mode: 'direct'; mailtoHref: string; whatsappHref: string }
  >(null);

  const directWhatsappGreeting = encodeURIComponent(
    lang === 'id'
      ? 'Halo Teuku Muhammad Revi, senang berkenalan melalui website personal Anda.'
      : 'Hello Teuku Muhammad Revi, nice to connect with you via your personal website.'
  );

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(info.email);
      } else {
        const helper = document.createElement('textarea');
        helper.value = info.email;
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        document.execCommand('copy');
        document.body.removeChild(helper);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setDeliveryState(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError(t(ui.form.errorRequired));
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setError(t(ui.form.errorInvalidEmail));
      return;
    }

    const selectedTopicOption = ui.form.topicOptions.find((opt) => opt.value === topic);
    const topicLabel = selectedTopicOption ? t(selectedTopicOption.label) : topic;

    // 1) Real HTTP POST when Formspree / Web3Forms endpoint is configured
    if (info.formEndpoint) {
      setSubmitting(true);
      try {
        const res = await fetch(info.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: trimmedName,
            email: trimmedEmail,
            topic: topicLabel,
            message: trimmedMessage,
          }),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        setDeliveryState({ mode: 'api' });
        setName('');
        setEmail('');
        setMessage('');
      } catch {
        setError(
          lang === 'id'
            ? 'Gagal mengirim melalui server formulir. Silakan kirim langsung ke email atau WhatsApp.'
            : 'Unable to send via the form endpoint. Please contact directly via email or WhatsApp.'
        );
      } finally {
        setSubmitting(false);
      }
      return;
    }

    // 2) Real direct delivery via visitor's email client (mailto:) + WhatsApp handoff
    const emailSubject = `[Personal Website] ${topicLabel} — ${trimmedName}`;
    const emailBody =
      lang === 'id'
        ? `Halo Teuku Muhammad Revi,\n\nNama: ${trimmedName}\nEmail: ${trimmedEmail}\nTopik: ${topicLabel}\n\nPesan:\n${trimmedMessage}`
        : `Hello Teuku Muhammad Revi,\n\nName: ${trimmedName}\nEmail: ${trimmedEmail}\nTopic: ${topicLabel}\n\nMessage:\n${trimmedMessage}`;

    const mailtoHref = `mailto:${info.email}?subject=${encodeURIComponent(
      emailSubject
    )}&body=${encodeURIComponent(emailBody)}`;
    const whatsappHref = `https://wa.me/${info.whatsappNumber}?text=${encodeURIComponent(
      emailBody
    )}`;

    const link = document.createElement('a');
    link.href = mailtoHref;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setDeliveryState({ mode: 'direct', mailtoHref, whatsappHref });
  };

  return (
    <section
      id="contact"
      className="relative scroll-mt-16 md:scroll-mt-[74px] py-20 md:py-28 bg-gradient-to-b from-obsidian-950 via-navy-900 to-obsidian-950 border-t border-white/5 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cyber-grid mask-radial-fade opacity-35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-10 w-[420px] h-[420px] rounded-full bg-cyan-400/10 blur-[120px]"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          number={contact.sectionNumber}
          label={t(contact.sectionLabel)}
          title={t(contact.title)}
          subtitle={t(contact.subtitle)}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Direct Personal Contact Cards */}
          <Reveal className="lg:col-span-5 space-y-4">
            {/* Email Card */}
            <div className="rounded-2xl glass-card-interactive p-5">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-cyan-400/15 border border-cyan-400/35 text-cyan-300 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      Email
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.05] hover:bg-cyan-400/15 border border-white/15 hover:border-cyan-400/40 text-[11px] font-mono text-cyan-200 transition-all"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3 h-3 text-cyan-300" />
                          <span>{t(ui.emailCopied)}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>{t(ui.copyEmail)}</span>
                        </>
                      )}
                    </button>
                  </div>
                  <a
                    href={`mailto:${info.email}`}
                    className="block mt-1.5 text-sm sm:text-base font-semibold text-white hover:text-cyan-300 transition-colors break-all"
                  >
                    {info.email}
                  </a>
                </div>
              </div>
            </div>

            {/* WhatsApp Card */}
            <a
              href={`https://wa.me/${info.whatsappNumber}?text=${directWhatsappGreeting}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3.5 rounded-2xl glass-card-interactive p-5"
            >
              <div className="w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-400/35 text-cyan-300 flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  WhatsApp
                </span>
                <p className="mt-0.5 text-sm sm:text-base font-semibold text-white">
                  {info.whatsappDisplay}
                </p>
              </div>
            </a>

            {/* LinkedIn Card (rendered only if provided) */}
            {info.linkedinUrl && (
              <a
                href={info.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3.5 rounded-2xl glass-card-interactive p-5"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-400/35 text-cyan-300 flex items-center justify-center shrink-0">
                  <Linkedin className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    LinkedIn
                  </span>
                  <p className="mt-0.5 text-sm sm:text-base font-semibold text-white truncate">
                    {info.linkedinDisplay}
                  </p>
                </div>
              </a>
            )}

            {/* Location Card */}
            <div className="flex items-center gap-3.5 rounded-2xl glass-card p-5">
              <div className="w-10 h-10 rounded-xl bg-cyan-400/15 border border-cyan-400/35 text-cyan-300 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  {lang === 'id' ? 'Domisili' : 'Location'}
                </span>
                <p className="mt-0.5 text-sm sm:text-base font-semibold text-white">
                  {t(info.location)}
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Personal Greeting Form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl glass-panel p-6 sm:p-8 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs uppercase tracking-wider text-slate-300 mb-2"
                  >
                    {t(ui.form.nameLabel)}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t(ui.form.namePlaceholder)}
                    className="w-full rounded-xl bg-obsidian-950/80 border border-white/15 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition-all"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs uppercase tracking-wider text-slate-300 mb-2"
                  >
                    {t(ui.form.emailLabel)}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t(ui.form.emailPlaceholder)}
                    className="w-full rounded-xl bg-obsidian-950/80 border border-white/15 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition-all"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-topic"
                  className="block font-mono text-xs uppercase tracking-wider text-slate-300 mb-2"
                >
                  {t(ui.form.topicLabel)}
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full rounded-xl bg-obsidian-950/80 border border-white/15 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 px-4 py-3 text-sm text-white outline-none transition-all"
                >
                  {ui.form.topicOptions.map((opt) => (
                    <option key={opt.value} value={opt.value} className="bg-obsidian-950">
                      {t(opt.label)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs uppercase tracking-wider text-slate-300 mb-2"
                >
                  {t(ui.form.messageLabel)}
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t(ui.form.messagePlaceholder)}
                  className="w-full rounded-xl bg-obsidian-950/80 border border-white/15 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition-all resize-none"
                />
              </div>

              {error && (
                <div
                  role="alert"
                  className="rounded-xl bg-red-500/15 border border-red-400/40 px-4 py-3 text-sm text-red-200"
                >
                  {error}
                </div>
              )}

              {deliveryState?.mode === 'api' && (
                <div
                  role="status"
                  className="rounded-xl bg-emerald-500/15 border border-emerald-400/40 p-4 text-sm text-emerald-100 space-y-1.5"
                >
                  <div className="flex items-center gap-2 font-semibold text-emerald-200">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{t(ui.form.successTitle)}</span>
                  </div>
                  <p className="text-emerald-100/90">{t(ui.form.successDescription)}</p>
                </div>
              )}

              {deliveryState?.mode === 'direct' && (
                <div
                  role="status"
                  className="rounded-xl bg-cyan-500/10 border border-cyan-400/40 p-4 text-sm text-slate-100 space-y-3"
                >
                  <div className="flex items-center gap-2 font-semibold text-cyan-200">
                    <CheckCircle2 className="w-4 h-4 shrink-0 text-cyan-300" />
                    <span>
                      {lang === 'id'
                        ? 'Pesan Siap Dikirim via Email / WhatsApp'
                        : 'Ready to Send via Email / WhatsApp'}
                    </span>
                  </div>
                  <p className="text-slate-300 leading-relaxed">
                    {t(ui.form.directDeliveryNote)}
                  </p>
                  <div className="flex flex-wrap gap-2.5 pt-1">
                    <a
                      href={deliveryState.mailtoHref}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white text-xs font-semibold transition-all"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>
                        {lang === 'id' ? 'Buka Aplikasi Email' : 'Open Email Client'}
                      </span>
                    </a>
                    <a
                      href={deliveryState.whatsappHref}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.05] hover:bg-cyan-400/15 border border-cyan-400/40 text-cyan-200 text-xs font-semibold transition-all"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>
                        {lang === 'id' ? 'Kirim via WhatsApp' : 'Send via WhatsApp'}
                      </span>
                    </a>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 disabled:opacity-60 text-white font-semibold text-sm shadow-neon-blue transition-all hover:-translate-y-0.5 active:translate-y-0"
              >
                <Send className="w-4 h-4" />
                <span>
                  {submitting
                    ? t(ui.form.submittingButton)
                    : t(ui.form.submitButton)}
                </span>
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
