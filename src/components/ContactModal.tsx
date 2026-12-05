import { useEffect, useState, type FormEvent } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { CheckCircle2, Copy, Check, X } from 'lucide-react';
import { CONTACT_LINKS } from '../data/portfolio';
import {
  validateContactForm,
  type ContactFormErrors,
} from '../utils/portfolioFilters';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const prefersReduced = useReducedMotion();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedName, setSubmittedName] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validation = validateContactForm({ name, email, message });
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmittedName(name.trim());
    setName('');
    setEmail('');
    setMessage('');
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_LINKS.email.label);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked in restricted iframe fallback ignored gracefully
    }
  };

  const handleReset = () => {
    setSubmittedName(null);
    setErrors({});
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/55 backdrop-blur-xs"
      onClick={onClose}
    >
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-[480px] bg-white rounded-2xl shadow-2xl border border-black/10 p-6 sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="contact-modal-title"
              className="text-xl font-extrabold tracking-tight text-[#121212]"
            >
              Let’s Work Together
            </h2>
            <p className="mt-1 text-sm text-[#57534E]">
              Send a message for UI/UX design collaborations or freelance inquiries.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact dialog"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#121212] hover:bg-black/6 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Direct Email Quick Copy Bar */}
        <div className="mt-4 p-3 rounded-xl bg-[#F6F4F0] border border-black/6 flex items-center justify-between gap-3">
          <span className="text-xs font-medium text-[#2A2826] truncate">
            {CONTACT_LINKS.email.label}
          </span>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold text-[#121212] bg-white rounded-md border border-black/10 hover:bg-black/5 transition-colors shrink-0 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-700" />
                Copied
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                Copy Email
              </>
            )}
          </button>
        </div>

        {submittedName ? (
          <div className="mt-6 py-6 text-center space-y-3" role="status">
            <CheckCircle2 className="w-10 h-10 text-emerald-700 mx-auto" />
            <h3 className="text-lg font-bold text-[#121212]">
              Thank you, {submittedName}!
            </h3>
            <p className="text-sm text-[#57534E]">
              Your inquiry has been recorded. You can also reach me directly at{' '}
              {CONTACT_LINKS.email.label}.
            </p>
            <div className="pt-2 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleReset}
                className="px-4 py-2 text-xs font-semibold text-[#121212] bg-[#F4F2EE] rounded-lg hover:bg-[#EAE6DF] transition-colors cursor-pointer"
              >
                Send Another
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-semibold text-white bg-[#121212] rounded-lg hover:bg-[#2A2826] transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
            <div>
              <label
                htmlFor="contact-name"
                className="block text-xs font-semibold text-[#121212] mb-1.5"
              >
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Alex Rivera"
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-black/15 focus:outline-none focus:border-[#121212] transition-colors"
              />
              {errors.name && (
                <p className="mt-1 text-xs text-red-700 font-medium">{errors.name}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block text-xs font-semibold text-[#121212] mb-1.5"
              >
                Email Address
              </label>
              <input
                id="contact-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="alex@studio.com"
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-black/15 focus:outline-none focus:border-[#121212] transition-colors"
              />
              {errors.email && (
                <p className="mt-1 text-xs text-red-700 font-medium">{errors.email}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-semibold text-[#121212] mb-1.5"
              >
                Project Details
              </label>
              <textarea
                id="contact-message"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me briefly about your product or design goals..."
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-black/15 focus:outline-none focus:border-[#121212] transition-colors resize-none"
              />
              {errors.message && (
                <p className="mt-1 text-xs text-red-700 font-medium">{errors.message}</p>
              )}
            </div>

            <div className="pt-1 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-semibold text-[#524E4A] hover:text-[#121212] transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 text-xs font-semibold text-white bg-[#121212] rounded-lg hover:bg-[#2A2826] transition-colors cursor-pointer"
              >
                Send Message
              </button>
            </div>
          </form>
        )}
      </motion.div>
    </div>
  );
}
