import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Mail,
  Phone,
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
      navigator.clipboard.writeText(fullText);
      setCopiedField('submitted-copy');
      setTimeout(() => setCopiedField(null), 3000);
    }
  };

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(label);
    setTimeout(() => setCopiedField(null), 2500);
  };

  const resetForm = () => {
    setLastSubmitted(null);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section id="contact" className="surface-dark py-20 sm:py-28 scroll-mt-24 sm:scroll-mt-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="pb-10 border-b border-[#F2F0E9]/14 space-y-3"
        >
          <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#C5FF45] font-semibold">
            09 · Contact &amp; Inquiries
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-[#F2F0E9]">
            Have an Idea? Let&apos;s Build Something Great.
          </h2>
          <p className="text-sm sm:text-base text-[#F2F0E9]/68 max-w-2xl">
            Open to opportunities in Python, Django, backend systems, Magento 2, and intelligent AI/LLM application development.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="editorial-card-dark rounded-3xl p-6 sm:p-8 space-y-6">
              <div>
                <h3 className="font-display font-bold text-xl text-[#F2F0E9]">
                  Direct Channels
                </h3>
                <p className="text-xs sm:text-sm text-[#F2F0E9]/65 mt-1">
                  Reach out directly via email, phone, LinkedIn, or GitHub.
                </p>
              </div>

              <div className="space-y-3.5">
                {/* Email */}
                <div className="p-4 rounded-2xl bg-[#101114] border border-[#F2F0E9]/12 flex items-center justify-between gap-3 hover:border-[#C5FF45]/50 transition-colors">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-[#1A1C23] border border-[#F2F0E9]/10 flex items-center justify-center text-[#C5FF45] shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[11px] font-mono text-[#F2F0E9]/55 uppercase">
                        Email
                      </div>
                      <a
                        href={`mailto:${PERSONAL_INFO.email}`}
                        className="text-xs sm:text-sm font-semibold text-[#F2F0E9] hover:text-[#C5FF45] transition-colors truncate block"
                      >
                        {PERSONAL_INFO.email}
                      </a>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopy(PERSONAL_INFO.email, 'email')}
                    className="p-2 min-w-[38px] min-h-[38px] flex items-center justify-center rounded-xl bg-[#181A20] hover:bg-[#22252D] border border-[#F2F0E9]/12 text-[#F2F0E9]/70 hover:text-[#C5FF45] transition-colors shrink-0 cursor-pointer"
                    title="Copy Email Address"
                    aria-label="Copy Email Address"
                  >
                    {copiedField === 'email' ? (
                      <Check className="w-4 h-4 text-[#C5FF45]" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {/* Phone */}
                <div className="p-4 rounded-2xl bg-[#101114] border border-[#F2F0E9]/12 flex items-center justify-between gap-3 hover:border-[#526BFF]/60 transition-colors">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-[#1A1C23] border border-[#F2F0E9]/10 flex items-center justify-center text-[#526BFF] shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[11px] font-mono text-[#F2F0E9]/55 uppercase">
                        Direct Phone
                      </div>
                      <a
                        href={PERSONAL_INFO.phoneHref}
                        className="text-xs sm:text-sm font-semibold text-[#F2F0E9] hover:text-[#526BFF] transition-colors truncate block"
                      >
                        {PERSONAL_INFO.phone}
                      </a>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopy(PERSONAL_INFO.phone, 'phone')}
                    className="p-2 min-w-[38px] min-h-[38px] flex items-center justify-center rounded-xl bg-[#181A20] hover:bg-[#22252D] border border-[#F2F0E9]/12 text-[#F2F0E9]/70 hover:text-[#C5FF45] transition-colors shrink-0 cursor-pointer"
                    title="Copy Phone Number"
                    aria-label="Copy Phone Number"
                  >
                    {copiedField === 'phone' ? (
                      <Check className="w-4 h-4 text-[#C5FF45]" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {/* Location */}
                <div className="p-4 rounded-2xl bg-[#101114] border border-[#F2F0E9]/12 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#1A1C23] border border-[#F2F0E9]/10 flex items-center justify-center text-[#F2F0E9] shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11px] font-mono text-[#F2F0E9]/55 uppercase">
                      Location
                    </div>
                    <div className="text-xs sm:text-sm font-semibold text-[#F2F0E9]">
                      {PERSONAL_INFO.location}
                    </div>
                  </div>
                </div>
              </div>

              {/* Profiles & Resume Row */}
              <div className="pt-4 border-t border-[#F2F0E9]/10 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <a
                  href={PERSONAL_INFO.linkedIn}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 min-h-[42px] rounded-full bg-[#101114] hover:border-[#526BFF] border border-[#F2F0E9]/14 text-xs font-semibold text-[#F2F0E9] transition-colors whitespace-nowrap"
                >
                  <Linkedin className="w-4 h-4 text-[#526BFF] shrink-0" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 min-h-[42px] rounded-full bg-[#101114] hover:border-[#C5FF45] border border-[#F2F0E9]/14 text-xs font-semibold text-[#F2F0E9] transition-colors whitespace-nowrap"
                >
                  <Github className="w-4 h-4 text-[#F2F0E9] shrink-0" />
                  <span>GitHub</span>
                </a>

                <a
                  href={PERSONAL_INFO.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  download="Pradipsinh_Jadeja_Resume.pdf"
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 min-h-[42px] rounded-full bg-[#101114] hover:border-[#C5FF45] border border-[#F2F0E9]/14 text-xs font-semibold text-[#F2F0E9] transition-colors whitespace-nowrap"
                >
                  <Download className="w-4 h-4 text-[#C5FF45] shrink-0" />
                  <span>Resume</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Form & Client Dispatch */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="lg:col-span-7"
          >
            <div className="editorial-card-dark rounded-3xl p-6 sm:p-8 relative">
              {/* Header */}
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-[#F2F0E9] tracking-tight">
                    Send a Message
                  </h3>
                  <p className="text-xs sm:text-sm text-[#F2F0E9]/65 mt-1">
                    Have an opportunity or project in mind? Reach out directly.
                  </p>
                </div>

                {savedInquiries.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setShowHistoryModal(true)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-mono font-semibold text-[#C5FF45] bg-[#101114] hover:bg-[#1E2028] border border-[#C5FF45]/35 transition-colors shrink-0 cursor-pointer"
                    title="View inquiries stored on this device"
                  >
                    <Clock className="w-3.5 h-3.5" />
                    <span>Inquiries ({savedInquiries.length})</span>
                  </button>
                )}
              </div>

              {lastSubmitted ? (
                /* Success & Delivery Actions Card */
                <div className="space-y-6">
                  <div className="p-5 rounded-2xl bg-[#101114] border border-[#C5FF45]/45 space-y-3">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#C5FF45] shrink-0 mt-0.5" />
                      <div className="space-y-1">
                        <h4 className="text-sm font-semibold text-[#F2F0E9]">
                          Inquiry Prepared &amp; Saved Successfully!
                        </h4>
                        <p className="text-xs text-[#F2F0E9]/70 leading-relaxed">
                          Your message has been archived on this device. You can open it in Gmail, launch your mail client, or copy the formatted message below.
                        </p>
                      </div>
                    </div>

                    <div className="mt-3 p-3.5 rounded-xl bg-[#16181D] border border-[#F2F0E9]/10 space-y-2 text-xs">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[#F2F0E9]/65 font-mono text-[11px] pb-2 border-b border-[#F2F0E9]/10">
                        <span>
                          To: <strong className="text-[#F2F0E9]">{PERSONAL_INFO.email}</strong>
                        </span>
                        <span>
                          From: <strong className="text-[#F2F0E9]">{lastSubmitted.name}</strong> (
                          {lastSubmitted.email})
                        </span>
                      </div>
                      <div className="font-semibold text-[#C5FF45] text-xs">
                        Subject: {lastSubmitted.subject}
                      </div>
                      <div className="text-[#F2F0E9]/82 whitespace-pre-wrap leading-relaxed max-h-36 overflow-y-auto bg-[#101114] p-2.5 rounded-lg">
                        {lastSubmitted.message}
                      </div>
                    </div>
                  </div>

                  {/* Dispatch Channels */}
                  <div className="space-y-2.5">
                    <div className="text-xs font-mono text-[#F2F0E9]/55 uppercase tracking-wider">
                      Delivery Channels
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <a
                        href={constructLinks(lastSubmitted).gmailUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full text-xs font-bold text-[#101114] bg-[#C5FF45] hover:bg-[#d5ff78] transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>Open in Gmail (Web)</span>
                      </a>

                      <a
                        href={constructLinks(lastSubmitted).mailtoUrl}
                        target="_top"
                        className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full text-xs font-semibold text-[#F2F0E9] bg-[#526BFF] hover:bg-[#667cff] transition-colors"
                      >
                        <Mail className="w-4 h-4" />
                        <span>Open in Mail Client</span>
                      </a>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(constructLinks(lastSubmitted).fullText, 'last-full')
                      }
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold text-[#F2F0E9]/80 hover:text-[#F2F0E9] bg-[#101114] border border-[#F2F0E9]/14 hover:border-[#C5FF45] transition-colors cursor-pointer"
                    >
                      {copiedField === 'last-full' ? (
                        <>
                          <Check className="w-4 h-4 text-[#C5FF45]" />
                          <span className="text-[#C5FF45]">
                            Formatted Message Copied to Clipboard!
                          </span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          <span>Copy Formatted Message to Clipboard</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="pt-3 flex items-center justify-between border-t border-[#F2F0E9]/10">
                    <button
                      type="button"
                      onClick={resetForm}
                      className="inline-flex items-center gap-1.5 text-xs text-[#C5FF45] hover:underline cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Send another message</span>
                    </button>

                    <span className="text-[11px] font-mono text-[#F2F0E9]/50">
                      Logged at {lastSubmitted.timestamp}
                    </span>
                  </div>
                </div>
              ) : (
                /* Interactive Input Form */
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-mono text-[#F2F0E9]/68 uppercase tracking-wider mb-1.5"
                      >
                        Your Name <span className="text-[#C5FF45]">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Alex Henderson"
                        className={`w-full px-4 py-3 rounded-xl bg-[#101114] border text-sm text-[#F2F0E9] placeholder-[#F2F0E9]/35 focus:outline-none focus:ring-1 transition-all ${
                          errors.name
                            ? 'border-rose-500/80 focus:ring-rose-500'
                            : 'border-[#F2F0E9]/14 focus:border-[#C5FF45] focus:ring-[#C5FF45]'
                        }`}
                      />
                      {errors.name && (
                        <p className="text-xs text-rose-400 mt-1">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-mono text-[#F2F0E9]/68 uppercase tracking-wider mb-1.5"
                      >
                        Your Email <span className="text-[#C5FF45]">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="alex@company.com"
                        className={`w-full px-4 py-3 rounded-xl bg-[#101114] border text-sm text-[#F2F0E9] placeholder-[#F2F0E9]/35 focus:outline-none focus:ring-1 transition-all ${
                          errors.email
                            ? 'border-rose-500/80 focus:ring-rose-500'
                            : 'border-[#F2F0E9]/14 focus:border-[#C5FF45] focus:ring-[#C5FF45]'
                        }`}
                      />
                      {errors.email && (
                        <p className="text-xs text-rose-400 mt-1">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-mono text-[#F2F0E9]/68 uppercase tracking-wider mb-1.5"
                    >
                      Subject{' '}
                      <span className="text-[#F2F0E9]/40 font-sans text-[11px] normal-case">
                        (Optional)
                      </span>
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="e.g. Django Backend Project / Full-time Opportunity"
                      className="w-full px-4 py-3 rounded-xl bg-[#101114] border border-[#F2F0E9]/14 text-sm text-[#F2F0E9] placeholder-[#F2F0E9]/35 focus:outline-none focus:border-[#C5FF45] focus:ring-1 focus:ring-[#C5FF45] transition-all"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-mono text-[#F2F0E9]/68 uppercase tracking-wider mb-1.5"
                    >
                      Message <span className="text-[#C5FF45]">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Describe your project, role, or inquiry..."
                      className={`w-full px-4 py-3 rounded-xl bg-[#101114] border text-sm text-[#F2F0E9] placeholder-[#F2F0E9]/35 focus:outline-none focus:ring-1 transition-all resize-none ${
                        errors.message
                          ? 'border-rose-500/80 focus:ring-rose-500'
                          : 'border-[#F2F0E9]/14 focus:border-[#C5FF45] focus:ring-[#C5FF45]'
                      }`}
                    />
                    {errors.message && (
                      <p className="text-xs text-rose-400 mt-1">{errors.message}</p>
                    )}
                  </div>

                  {/* Preferred Send Method */}
                  <div className="pt-1">
                    <label className="block text-xs font-mono text-[#F2F0E9]/68 uppercase tracking-wider mb-2">
                      Preferred Send Method
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      <button
                        type="button"
                        onClick={() => setSendMethod('gmail')}
                        className={`p-2.5 min-h-[54px] rounded-xl border text-xs font-semibold flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
                          sendMethod === 'gmail'
                            ? 'bg-[#C5FF45] border-[#C5FF45] text-[#101114]'
                            : 'bg-[#101114] border-[#F2F0E9]/14 text-[#F2F0E9]/72 hover:text-[#F2F0E9]'
                        }`}
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span className="whitespace-nowrap">Gmail (Web)</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setSendMethod('mailto')}
                        className={`p-2.5 min-h-[54px] rounded-xl border text-xs font-semibold flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
                          sendMethod === 'mailto'
                            ? 'bg-[#526BFF] border-[#526BFF] text-[#F2F0E9]'
                            : 'bg-[#101114] border-[#F2F0E9]/14 text-[#F2F0E9]/72 hover:text-[#F2F0E9]'
                        }`}
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span className="whitespace-nowrap">Mail App</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setSendMethod('copy')}
                        className={`p-2.5 min-h-[54px] rounded-xl border text-xs font-semibold flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
                          sendMethod === 'copy'
                            ? 'bg-[#F2F0E9] border-[#F2F0E9] text-[#101114]'
                            : 'bg-[#101114] border-[#F2F0E9]/14 text-[#F2F0E9]/72 hover:text-[#F2F0E9]'
                        }`}
                      >
                        <Copy className="w-3.5 h-3.5" />
                        <span className="whitespace-nowrap">Copy Only</span>
                      </button>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full mt-2 inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full text-sm font-display font-bold text-[#101114] bg-[#C5FF45] hover:bg-[#d5ff78] transition-colors disabled:opacity-50 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <span>Preparing Message...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>
                          {sendMethod === 'gmail' && 'Open in Gmail & Send'}
                          {sendMethod === 'mailto' && 'Open in Mail Client'}
                          {sendMethod === 'copy' && 'Copy Message to Clipboard'}
                        </span>
                      </>
                    )}
                  </button>

                  <p className="text-[11px] text-[#F2F0E9]/55 text-center font-mono pt-1">
                    Direct recipient:{' '}
                    <span className="text-[#C5FF45]">{PERSONAL_INFO.email}</span>
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Inquiries History Modal */}
      {showHistoryModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 md:bg-black/80 md:backdrop-blur-sm"
          onClick={() => setShowHistoryModal(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Saved Inquiries Archive"
        >
          <div
            className="w-full max-w-xl max-h-[80dvh] overflow-y-auto rounded-2xl bg-[#16181D] border border-[#F2F0E9]/16 p-6 space-y-4 text-[#F2F0E9] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#F2F0E9]/12">
              <div className="flex items-center gap-2 text-sm font-bold font-display">
                <Inbox className="w-4 h-4 text-[#C5FF45]" />
                <span>Saved Inquiries Archive</span>
              </div>
              <div className="flex items-center gap-2">
                {savedInquiries.length > 0 && (
                  <button
                    type="button"
                    onClick={clearInquiries}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Clear All</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setShowHistoryModal(false)}
                  className="px-2.5 py-1 rounded-lg text-xs text-[#F2F0E9]/65 hover:text-[#F2F0E9] cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>

            {savedInquiries.length === 0 ? (
              <p className="text-xs text-[#F2F0E9]/60 py-8 text-center">
                No saved inquiries found on this device.
              </p>
            ) : (
              <div className="space-y-3">
                {savedInquiries.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 rounded-xl bg-[#101114] border border-[#F2F0E9]/12 space-y-2 text-xs"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="font-semibold text-[#F2F0E9]">{item.subject}</div>
                        <div className="text-[11px] font-mono text-[#526BFF]">
                          From: {item.name} ({item.email})
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono text-[#F2F0E9]/50">
                          {item.timestamp}
                        </span>
                        <button
                          type="button"
                          onClick={() => deleteInquiry(item.id)}
                          className="p-1 rounded text-[#F2F0E9]/55 hover:text-rose-400 hover:bg-white/5 transition-colors cursor-pointer"
                          title="Delete entry"
                          aria-label="Delete inquiry"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <p className="text-xs text-[#F2F0E9]/80 whitespace-pre-wrap bg-[#16181D] p-2.5 rounded border border-[#F2F0E9]/8">
                      {item.message}
                    </p>

                    <div className="flex items-center gap-2 pt-1">
                      <a
                        href={constructLinks(item).gmailUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] text-[#C5FF45] hover:underline"
                      >
                        <ExternalLink className="w-3 h-3" />
                        <span>Open in Gmail</span>
                      </a>
                      <span className="text-[#F2F0E9]/30">•</span>
                      <button
                        type="button"
                        onClick={() => handleCopy(constructLinks(item).fullText, item.id)}
                        className="inline-flex items-center gap-1 text-[11px] text-[#526BFF] hover:underline cursor-pointer"
                      >
                        {copiedField === item.id ? (
                          <>
                            <Check className="w-3 h-3 text-[#C5FF45]" />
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
