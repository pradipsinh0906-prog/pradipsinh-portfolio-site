import React, { useState } from 'react';
import {
  Mail,
  MessageCircle,
  Linkedin,
  Github,
  Send,
  CheckCircle2,
  Copy,
  Check,
  MapPin,
  ExternalLink,
  RotateCcw,
  Clock,
  Trash2,
  Inbox,
  Download,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { TextScramble } from './motion/TextScramble';
import { MagneticWrap } from './motion/MagneticButton';

interface SavedInquiry {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  timestamp: string;
}

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [sendMethod, setSendMethod] = useState<'gmail' | 'mailto' | 'copy'>('gmail');
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [lastSubmitted, setLastSubmitted] = useState<SavedInquiry | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [showHistoryModal, setShowHistoryModal] = useState(false);

  const [savedInquiries, setSavedInquiries] = useState<SavedInquiry[]>(() => {
    try {
      const stored = localStorage.getItem('portfolio_inquiries');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const saveInquiryToStorage = (inquiry: SavedInquiry) => {
    try {
      const updated = [inquiry, ...savedInquiries];
      setSavedInquiries(updated);
      localStorage.setItem('portfolio_inquiries', JSON.stringify(updated));
    } catch (e) {
      console.error('Failed to save to localStorage', e);
    }
  };

  const clearInquiries = () => {
    setSavedInquiries([]);
    try {
      localStorage.removeItem('portfolio_inquiries');
    } catch (e) {
      console.error('Failed to clear localStorage', e);
    }
  };

  const deleteInquiry = (id: string) => {
    const updated = savedInquiries.filter((item) => item.id !== id);
    setSavedInquiries(updated);
    try {
      localStorage.setItem('portfolio_inquiries', JSON.stringify(updated));
    } catch (e) {
      console.error('Failed to update localStorage', e);
    }
  };

  const validate = () => {
    const newErrors: { name?: string; email?: string; message?: string } = {};
    if (!formData.name.trim()) newErrors.name = 'Please provide your name';
    if (!formData.email.trim()) {
      newErrors.email = 'Please provide your email address';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.message.trim()) newErrors.message = 'Please provide a message or inquiry';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const constructLinks = (data: {
    name: string;
    email: string;
    subject: string;
    message: string;
  }) => {
    const subjectLine = data.subject.trim() || `Portfolio Inquiry from ${data.name.trim()}`;
    const bodyContent = `Hi Pradipsinh,\n\n${data.message.trim()}\n\n---\nSender: ${data.name.trim()}\nContact Email: ${data.email.trim()}`;

    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      PERSONAL_INFO.email
    )}&su=${encodeURIComponent(subjectLine)}&body=${encodeURIComponent(bodyContent)}`;

    const mailtoUrl = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
      subjectLine
    )}&body=${encodeURIComponent(bodyContent)}`;

    const fullText = `To: ${PERSONAL_INFO.email}\nSubject: ${subjectLine}\nFrom: ${data.name} <${data.email}>\n\n${data.message}`;

    return { subjectLine, bodyContent, gmailUrl, mailtoUrl, fullText };
  };

  const safeCopy = (text: string) => {
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        navigator.clipboard.writeText(text).catch(() => {});
      }
    } catch {
      // Ignore clipboard errors in restricted contexts
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    const { subjectLine, gmailUrl, mailtoUrl, fullText } = constructLinks(formData);

    const newInquiry: SavedInquiry = {
      id: Date.now().toString(),
      name: formData.name.trim(),
      email: formData.email.trim(),
      subject: subjectLine,
      message: formData.message.trim(),
      timestamp: new Date().toLocaleString(),
    };

    saveInquiryToStorage(newInquiry);
    setLastSubmitted(newInquiry);
    setIsSubmitting(false);

    if (sendMethod === 'gmail') {
      const link = document.createElement('a');
      link.href = gmailUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else if (sendMethod === 'mailto') {
      const link = document.createElement('a');
      link.href = mailtoUrl;
      link.target = '_top';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else if (sendMethod === 'copy') {
      safeCopy(fullText);
      setCopiedField('submitted-copy');
      setTimeout(() => setCopiedField(null), 3000);
    }
  };

  const handleCopy = (text: string, label: string) => {
    safeCopy(text);
    setCopiedField(label);
    setTimeout(() => setCopiedField(null), 2500);
  };

  const resetForm = () => {
    setLastSubmitted(null);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section
      id="contact"
      className="relative py-20 sm:py-28 bg-[#05070D] text-[#F8FAFC] border-b border-white/10 scroll-mt-24 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_15%_30%,rgba(139,92,246,0.14),transparent_55%),radial-gradient(ellipse_at_85%_75%,rgba(6,182,212,0.12),transparent_55%)]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Contact Overview & Direct Channels */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <div className="font-mono text-xs tracking-[0.18em] uppercase text-[#22D3EE]">
                <TextScramble text="CONTACT / START A CONVERSATION" />
              </div>
              <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.03] tracking-tight text-[#F8FAFC]">
                Have something{' '}
                <span className="bg-gradient-to-r from-[#8B5CF6] via-[#22D3EE] to-[#F59E0B] bg-clip-text text-transparent">
                  worth building?
                </span>
              </h2>
              <p className="text-base text-[#94A3B8] leading-[1.7] max-w-md pt-1">
                I&apos;m open to discussing new projects, business websites, digital products and development opportunities.
              </p>
            </div>

            {/* Direct Contact Channels */}
            <div className="space-y-3 pt-4 border-t border-white/10">
              {/* Email */}
              <div className="rounded-xl bg-[#0B101D] border border-white/10 p-4 flex items-center justify-between gap-3 transition-colors duration-200 hover:border-[#22D3EE]/45">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="inline-flex items-center gap-3 min-w-0 min-h-[44px] text-sm font-mono text-[#F8FAFC] hover:text-[#22D3EE] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#22D3EE] shrink-0" />
                  <span className="truncate">{PERSONAL_INFO.email}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PERSONAL_INFO.email, 'email')}
                  aria-label="Copy Email Address"
                  className="p-2 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg border border-white/10 bg-[#11182B] text-[#94A3B8] hover:text-[#22D3EE] hover:border-[#22D3EE]/50 cursor-pointer shrink-0 transition-colors"
                >
                  {copiedField === 'email' ? (
                    <Check className="w-4 h-4 text-[#22D3EE]" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* WhatsApp */}
              <a
                href={PERSONAL_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-[#0B101D] border border-white/10 p-4 min-h-[56px] flex items-center justify-between gap-3 text-sm font-mono text-[#F8FAFC] hover:border-[#22D3EE]/45 hover:text-[#22D3EE] transition-colors"
              >
                <span className="inline-flex items-center gap-3 min-w-0">
                  <MessageCircle className="w-4 h-4 text-[#22D3EE] shrink-0" />
                  <span className="truncate">WhatsApp · {PERSONAL_INFO.phone}</span>
                </span>
                <ExternalLink className="w-4 h-4 text-[#94A3B8] shrink-0" />
              </a>

              {/* LinkedIn + GitHub + Resume Row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                <a
                  href={PERSONAL_INFO.linkedIn}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl bg-[#0B101D] border border-white/10 text-[#F8FAFC] hover:border-[#22D3EE] hover:text-[#22D3EE] font-display font-semibold text-xs transition-colors whitespace-nowrap touch-manipulation"
                >
                  <Linkedin className="w-4 h-4 shrink-0" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl bg-[#0B101D] border border-white/10 text-[#F8FAFC] hover:border-[#22D3EE] hover:text-[#22D3EE] font-display font-semibold text-xs transition-colors whitespace-nowrap touch-manipulation"
                >
                  <Github className="w-4 h-4 shrink-0" />
                  <span>GitHub</span>
                </a>

                <a
                  href={PERSONAL_INFO.resumeUrl}
                  download="Pradipsinh_Jadeja_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl bg-[#0B101D] border border-white/10 text-[#F8FAFC] hover:border-[#22D3EE] hover:text-[#22D3EE] font-display font-semibold text-xs transition-colors whitespace-nowrap touch-manipulation"
                >
                  <Download className="w-4 h-4 shrink-0" />
                  <span>Resume</span>
                </a>
              </div>

              <div className="flex items-center gap-2 pt-2 font-mono text-xs text-[#94A3B8]">
                <MapPin className="w-3.5 h-3.5 text-[#F59E0B] shrink-0" />
                <span>{PERSONAL_INFO.location}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-[#0B101D] border border-white/10 p-6 sm:p-8 lg:p-10 shadow-[0_24px_64px_rgba(5,7,13,0.6)]">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-7 pb-5 border-b border-white/10">
                <div>
                  <h3 className="font-display font-bold text-2xl text-[#F8FAFC]">
                    Send a Message
                  </h3>
                  <p className="text-xs sm:text-sm text-[#94A3B8] mt-1">
                    Compose directly via Gmail, your default mail client, or clipboard.
                  </p>
                </div>

                {savedInquiries.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setShowHistoryModal(true)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[44px] rounded-xl text-xs font-mono font-semibold text-white bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] hover:brightness-110 transition-all shrink-0 cursor-pointer whitespace-nowrap"
                  >
                    <Clock className="w-3.5 h-3.5 shrink-0" />
                    <span>Inquiries ({savedInquiries.length})</span>
                  </button>
                )}
              </div>

              {lastSubmitted ? (
                <div className="space-y-5">
                  <div className="p-5 rounded-xl bg-[#05070D] border border-[#22D3EE]/40 space-y-3">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#22D3EE] shrink-0 mt-0.5" />
                      <div className="space-y-1">
                        <h4 className="text-sm font-bold text-[#F8FAFC]">
                          Inquiry Prepared &amp; Saved
                        </h4>
                        <p className="text-xs text-[#94A3B8] leading-relaxed">
                          Saved on this device. Open in Gmail, launch your mail client, or copy the formatted message below.
                        </p>
                      </div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-[#11182B] border border-white/10 space-y-2 text-xs">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[#94A3B8] font-mono text-[11px] pb-2 border-b border-white/10">
                        <span>
                          To: <strong className="text-[#F8FAFC]">{PERSONAL_INFO.email}</strong>
                        </span>
                        <span>
                          From: <strong className="text-[#F8FAFC]">{lastSubmitted.name}</strong>
                        </span>
                      </div>
                      <div className="font-semibold text-[#22D3EE]">
                        Subject: {lastSubmitted.subject}
                      </div>
                      <div className="text-[#F8FAFC]/90 whitespace-pre-wrap leading-relaxed max-h-36 overflow-y-auto bg-[#05070D] p-3 rounded-lg border border-white/10">
                        {lastSubmitted.message}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <a
                        href={constructLinks(lastSubmitted).gmailUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[48px] rounded-xl text-xs font-display font-bold text-white bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] hover:brightness-110 transition-all whitespace-nowrap"
                      >
                        <ExternalLink className="w-4 h-4 shrink-0" />
                        <span>Open in Gmail (Web)</span>
                      </a>

                      <a
                        href={constructLinks(lastSubmitted).mailtoUrl}
                        target="_top"
                        className="inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[48px] rounded-xl text-xs font-display font-bold text-[#F8FAFC] bg-[#11182B] border border-white/15 hover:border-[#22D3EE] hover:text-[#22D3EE] transition-colors whitespace-nowrap"
                      >
                        <Mail className="w-4 h-4 shrink-0" />
                        <span>Open in Mail Client</span>
                      </a>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(constructLinks(lastSubmitted).fullText, 'last-full')
                      }
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] rounded-xl text-xs font-display font-semibold text-[#F8FAFC] bg-[#05070D] border border-white/15 hover:border-[#22D3EE] transition-colors cursor-pointer"
                    >
                      {copiedField === 'last-full' ? (
                        <>
                          <Check className="w-4 h-4 text-[#22D3EE]" />
                          <span className="text-[#22D3EE]">
                            Formatted Message Copied
                          </span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          <span>Copy Formatted Message</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="pt-3 flex items-center justify-between border-t border-white/10">
                    <button
                      type="button"
                      onClick={resetForm}
                      className="inline-flex items-center gap-1.5 min-h-[44px] text-xs font-semibold text-[#22D3EE] hover:underline cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Send another message</span>
                    </button>

                    <span className="text-[11px] font-mono text-[#94A3B8]">
                      {lastSubmitted.timestamp}
                    </span>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-mono text-[#F8FAFC]/90 uppercase tracking-wider mb-2"
                      >
                        Your Name <span className="text-[#22D3EE]">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={formData.name}
                        onChange={(e) => {
                          setFormData({ ...formData, name: e.target.value });
                          if (errors.name) setErrors({ ...errors, name: undefined });
                        }}
                        placeholder="Your name"
                        aria-invalid={Boolean(errors.name)}
                        className={`w-full px-4 py-3 min-h-[48px] rounded-xl bg-[#05070D] border text-sm text-[#F8FAFC] placeholder-[#94A3B8]/60 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#22D3EE] transition-colors ${
                          errors.name
                            ? 'border-[#F87171]'
                            : 'border-white/10 focus:border-[#22D3EE]'
                        }`}
                      />
                      {errors.name && (
                        <p role="alert" className="text-xs text-[#F87171] mt-1.5">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-mono text-[#F8FAFC]/90 uppercase tracking-wider mb-2"
                      >
                        Your Email <span className="text-[#22D3EE]">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => {
                          setFormData({ ...formData, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: undefined });
                        }}
                        placeholder="you@example.com"
                        aria-invalid={Boolean(errors.email)}
                        className={`w-full px-4 py-3 min-h-[48px] rounded-xl bg-[#05070D] border text-sm text-[#F8FAFC] placeholder-[#94A3B8]/60 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#22D3EE] transition-colors ${
                          errors.email
                            ? 'border-[#F87171]'
                            : 'border-white/10 focus:border-[#22D3EE]'
                        }`}
                      />
                      {errors.email && (
                        <p role="alert" className="text-xs text-[#F87171] mt-1.5">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-mono text-[#F8FAFC]/90 uppercase tracking-wider mb-2"
                    >
                      Subject{' '}
                      <span className="font-sans text-[11px] normal-case text-[#94A3B8]">
                        (Optional)
                      </span>
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="e.g. Custom Business Website / Django Backend / AI App"
                      className="w-full px-4 py-3 min-h-[48px] rounded-xl bg-[#05070D] border border-white/10 text-sm text-[#F8FAFC] placeholder-[#94A3B8]/60 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#22D3EE] focus:border-[#22D3EE] transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-mono text-[#F8FAFC]/90 uppercase tracking-wider mb-2"
                    >
                      Project Details or Message <span className="text-[#22D3EE]">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={formData.message}
                      onChange={(e) => {
                        setFormData({ ...formData, message: e.target.value });
                        if (errors.message) setErrors({ ...errors, message: undefined });
                      }}
                      placeholder="Tell me about what you're looking to build..."
                      aria-invalid={Boolean(errors.message)}
                      className={`w-full px-4 py-3 rounded-xl bg-[#05070D] border text-sm text-[#F8FAFC] placeholder-[#94A3B8]/60 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#22D3EE] transition-colors resize-none ${
                        errors.message
                          ? 'border-[#F87171]'
                          : 'border-white/10 focus:border-[#22D3EE]'
                      }`}
                    />
                    {errors.message && (
                      <p role="alert" className="text-xs text-[#F87171] mt-1.5">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <div className="block text-xs font-mono text-[#F8FAFC]/90 uppercase tracking-wider mb-2">
                      Send Method
                    </div>
                    <div className="grid grid-cols-3 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setSendMethod('gmail')}
                        className={`p-3 min-h-[48px] rounded-xl border text-xs font-display font-bold flex flex-col sm:flex-row items-center justify-center gap-1.5 transition-all cursor-pointer touch-manipulation whitespace-nowrap ${
                          sendMethod === 'gmail'
                            ? 'bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] border-transparent text-white shadow-[0_6px_20px_rgba(139,92,246,0.3)]'
                            : 'bg-[#05070D] border-white/10 text-[#94A3B8] hover:text-[#F8FAFC] hover:border-white/25'
                        }`}
                      >
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                        <span>Gmail</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setSendMethod('mailto')}
                        className={`p-3 min-h-[48px] rounded-xl border text-xs font-display font-bold flex flex-col sm:flex-row items-center justify-center gap-1.5 transition-all cursor-pointer touch-manipulation whitespace-nowrap ${
                          sendMethod === 'mailto'
                            ? 'bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] border-transparent text-white shadow-[0_6px_20px_rgba(139,92,246,0.3)]'
                            : 'bg-[#05070D] border-white/10 text-[#94A3B8] hover:text-[#F8FAFC] hover:border-white/25'
                        }`}
                      >
                        <Mail className="w-3.5 h-3.5 shrink-0" />
                        <span>Mail App</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setSendMethod('copy')}
                        className={`p-3 min-h-[48px] rounded-xl border text-xs font-display font-bold flex flex-col sm:flex-row items-center justify-center gap-1.5 transition-all cursor-pointer touch-manipulation whitespace-nowrap ${
                          sendMethod === 'copy'
                            ? 'bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] border-transparent text-white shadow-[0_6px_20px_rgba(139,92,246,0.3)]'
                            : 'bg-[#05070D] border-white/10 text-[#94A3B8] hover:text-[#F8FAFC] hover:border-white/25'
                        }`}
                      >
                        <Copy className="w-3.5 h-3.5 shrink-0" />
                        <span>Copy Only</span>
                      </button>
                    </div>
                  </div>

                  <MagneticWrap className="w-full block">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-xl text-sm font-display font-bold text-white bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] hover:brightness-110 shadow-[0_10px_30px_rgba(139,92,246,0.28)] transition-all duration-200 disabled:opacity-50 cursor-pointer touch-manipulation active:scale-[0.99]"
                    >
                      {isSubmitting ? (
                        <span>Preparing Message...</span>
                      ) : (
                        <>
                          <Send className="w-4 h-4 shrink-0" />
                          <span>
                            {sendMethod === 'gmail' && 'Open in Gmail & Send'}
                            {sendMethod === 'mailto' && 'Open in Mail Client'}
                            {sendMethod === 'copy' && 'Copy Message to Clipboard'}
                          </span>
                        </>
                      )}
                    </button>
                  </MagneticWrap>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Inquiries History Modal */}
      {showHistoryModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#05070D]/90"
          onClick={() => setShowHistoryModal(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Saved Inquiries Archive"
        >
          <div
            className="w-full max-w-xl max-h-[80dvh] overflow-y-auto rounded-2xl bg-[#0B101D] border border-white/15 p-5 sm:p-6 space-y-4 text-[#F8FAFC] shadow-[0_24px_64px_rgba(5,7,13,0.85)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center gap-2 text-sm font-bold font-display">
                <Inbox className="w-4 h-4 text-[#22D3EE]" />
                <span>Saved Inquiries</span>
              </div>
              <div className="flex items-center gap-2">
                {savedInquiries.length > 0 && (
                  <button
                    type="button"
                    onClick={clearInquiries}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 min-h-[40px] rounded-lg text-xs text-[#F87171] hover:bg-[#11182B] transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Clear All</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setShowHistoryModal(false)}
                  className="px-3.5 py-1.5 min-h-[40px] rounded-lg bg-[#11182B] border border-white/15 text-xs font-semibold text-[#F8FAFC] hover:border-[#22D3EE] hover:text-[#22D3EE] cursor-pointer transition-colors"
                >
                  Close
                </button>
              </div>
            </div>

            {savedInquiries.length === 0 ? (
              <p className="text-xs text-[#94A3B8] py-8 text-center">
                No saved inquiries found on this device.
              </p>
            ) : (
              <div className="space-y-3">
                {savedInquiries.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 rounded-xl bg-[#11182B] border border-white/10 space-y-2 text-xs"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="font-semibold text-[#F8FAFC]">{item.subject}</div>
                        <div className="text-[11px] font-mono text-[#22D3EE]">
                          From: {item.name} ({item.email})
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono text-[#94A3B8]">
                          {item.timestamp}
                        </span>
                        <button
                          type="button"
                          onClick={() => deleteInquiry(item.id)}
                          className="p-1.5 rounded text-[#94A3B8] hover:text-[#F87171] transition-colors cursor-pointer"
                          aria-label="Delete inquiry"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <p className="text-xs text-[#94A3B8] whitespace-pre-wrap bg-[#05070D] p-2.5 rounded-lg border border-white/10">
                      {item.message}
                    </p>

                    <div className="flex items-center gap-3 pt-1">
                      <a
                        href={constructLinks(item).gmailUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#22D3EE] hover:underline"
                      >
                        <ExternalLink className="w-3 h-3" />
                        <span>Open in Gmail</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopy(constructLinks(item).fullText, item.id)}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#F8FAFC] hover:underline cursor-pointer"
                      >
                        {copiedField === item.id ? (
                          <>
                            <Check className="w-3 h-3 text-[#22D3EE]" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>Copy Message</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
