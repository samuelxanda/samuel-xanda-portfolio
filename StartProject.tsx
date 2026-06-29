import React, { useEffect, useState } from 'react';
import { isValidPhoneNumber } from 'react-phone-number-input';
import { parsePhoneNumberFromString } from 'libphonenumber-js';
import { PhoneInput } from './components/ui/PhoneInput';
import { Loader2 } from 'lucide-react';
import { trackEvent } from './lib/tracker';

// Tier mapping for display
const TIER_LABELS: Record<string, string> = {
  'biz-1': 'Business Starter',
  'biz-2': 'Business Growth',
  'biz-3': 'Business Pro',
  'found-1': 'Idea Launch (MVP Lite)',
  'found-2': 'MVP Build',
  'found-3': 'MVP Plus',
  'startup-1': 'Product Foundation',
  'startup-2': 'Product Growth',
  'startup-3': 'Scale & Maintain',
};

function getTierLabel(tierId: string | null) {
  return tierId && TIER_LABELS[tierId] ? TIER_LABELS[tierId] : null;
}

function useQuery() {
  return new URLSearchParams(window.location.search);
}

export const StartProject: React.FC = () => {
  // Theme initialization
  useEffect(() => {
    const saved = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const shouldBeDark = saved ? saved === 'dark' : prefersDark;
    document.documentElement.classList.toggle('dark', shouldBeDark);
  }, []);

  const query = useQuery();
  const tierId = query.get('tier');
  const tierLabel = getTierLabel(tierId);

  // Form state
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    role: '',
    projectType: '',
    goal: '',
    stage: '',
    budget: '',
    timeline: '',
    notes: '',
    tier: tierId || '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setForm((prev) => ({ ...prev, tier: tierId || '' }));
  }, [tierId]);

  // Validation
  function validate() {
    const newErrors: Record<string, string> = {};
    if (!form.fullName.trim()) newErrors.fullName = 'Required';
    if (!form.email.trim() || !/^\S+@\S+\.\S+$/.test(form.email)) newErrors.email = 'Valid email required';
    if (form.phone.trim()) {
      // Validate phone number using libphonenumber-js
      if (!isValidPhoneNumber(form.phone)) {
        newErrors.phone = 'Valid phone required';
      } else {
        const phoneObj = parsePhoneNumberFromString(form.phone);
        if (phoneObj) {
          // Rwanda: +250XXXXXXXXX (12 digits total)
          if (phoneObj.country === 'RW') {
            const digits = form.phone.replace(/\D/g, '');
            if (digits.length !== 12) {
              newErrors.phone = 'Rwanda numbers must be 12 digits (country code + 9 digits)';
            }
          }
        }
      }
    }
    if (!form.role) newErrors.role = 'Required';
    if (!form.projectType) newErrors.projectType = 'Required';
    if (!form.goal) newErrors.goal = 'Required';
    if (!form.stage) newErrors.stage = 'Required';
    if (!form.budget) newErrors.budget = 'Required';
    if (!form.timeline) newErrors.timeline = 'Required';
    return newErrors;
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      setSubmitting(true);
      const encode = (data: Record<string, string>) =>
        Object.keys(data)
          .map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(data[key])}`)
          .join('&');

      // Format phone number to E.164 (with country code) if possible
      let phoneToSend = form.phone;
      if (form.phone) {
        const phoneObj = parsePhoneNumberFromString(form.phone);
        if (phoneObj) {
          phoneToSend = phoneObj.number; // E.164 format
        }
      }

      fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encode({
          'form-name': 'start-project',
          'bot-field': '',
          ...form,
          phone: phoneToSend,
          tierLabel: tierLabel || '',
        }),
      })
        .then(() => {
          trackEvent('inquiry_form_submitted', { tier: tierLabel || '' });
          setSubmitted(true);
          setErrors({});
          setForm((prev) => ({
            ...prev,
            fullName: '',
            email: '',
            phone: '',
            company: '',
            role: '',
            projectType: '',
            goal: '',
            stage: '',
            budget: '',
            timeline: '',
            notes: '',
          }));
          window.setTimeout(() => {
            setSubmitted(false);
            setSubmitting(false);
          }, 4000);
        })
        .catch(() => {
          alert('There was an error submitting the form. Please try again.');
          setSubmitting(false);
        });
    }
  }

  // Layout classes reused from ServiceCard
  return (
    <div className="w-full min-h-screen flex items-center justify-center dark:bg-dark-bg bg-neutral px-4 py-12 relative transition-colors duration-500">
      {/* Back to Home link always visible top left */}
      <a href="/" className="absolute top-6 left-6 text-xs dark:text-zinc-400 text-gray-500 dark:hover:text-white hover:text-gray-800 dark:bg-zinc-900/80 bg-white/80 backdrop-blur-sm px-3 py-2 rounded shadow transition-colors font-semibold">← Back to Home</a>
      <div className="max-w-2xl w-full dark:bg-[#121212] bg-white border dark:border-white/5 border-gray-200 p-8 md:p-12 rounded-xl shadow-lg transition-colors duration-500">
        {!submitted ? (
          <form 
            onSubmit={handleSubmit} 
            className="space-y-8"
            name="start-project" 
            method="POST" 
            data-netlify="true" 
            data-netlify-honeypot="bot-field"
            action="/thanks"
          >
            {/* Netlify hidden input for form name */}
            <input type="hidden" name="form-name" value="start-project" />
            <input type="hidden" name="tier" value={form.tier} />
            <input type="text" name="bot-field" className="hidden" />
            <div>
              <h2 className="text-3xl font-bold dark:text-white text-gray-900 mb-2 tracking-tight transition-colors duration-500">Start a Project</h2>
              <p className="dark:text-zinc-400 text-gray-500 mb-4 transition-colors duration-500">This form helps scope your build and determine next steps.</p>
              {tierLabel && (
                <div className="text-xs dark:text-zinc-500 text-gray-400 mb-4 transition-colors duration-500">Selected tier: <span className="font-semibold dark:text-white text-gray-900">{tierLabel}</span></div>
              )}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold dark:text-zinc-400 text-gray-500 mb-2 transition-colors duration-500">Full name *</label>
                <input name="fullName" value={form.fullName} onChange={handleChange} className="w-full dark:bg-zinc-900 bg-gray-100 dark:text-white text-gray-900 p-3 rounded border dark:border-white/10 border-gray-300 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:outline-none transition-shadow" required autoComplete="name" />
                {errors.fullName && <div className="text-xs text-red-500 mt-1" role="alert">{errors.fullName}</div>}
              </div>
              <div>
                <label className="block text-xs font-bold dark:text-zinc-400 text-gray-500 mb-2 transition-colors duration-500">Email *</label>
                <input name="email" type="email" value={form.email} onChange={handleChange} className="w-full dark:bg-zinc-900 bg-gray-100 dark:text-white text-gray-900 p-3 rounded border dark:border-white/10 border-gray-300 transition-colors duration-500" required autoComplete="email" />
                {errors.email && <div className="text-xs text-red-500 mt-1">{errors.email}</div>}
              </div>
              <div>
                <label className="block text-xs font-bold dark:text-zinc-400 text-gray-500 mb-2 transition-colors duration-500">Phone</label>
                <PhoneInput
                  international
                  defaultCountry="RW"
                  name="phone"
                  value={form.phone}
                  onChange={(value) => {
                    const raw = value || '';
                    const digits = raw.replace(/\D/g, '');
                    // Rwanda: +250XXXXXXXXX (12 digits total)
                    if (raw.startsWith('+250')) {
                      if (digits.length <= 12) {
                        setForm({ ...form, phone: raw });
                      }
                    } else {
                      // Other countries: up to 15 digits (E.164)
                      if (digits.length <= 15) {
                        setForm({ ...form, phone: raw });
                      }
                    }
                  }}
                  className="w-full"
                />
                {errors.phone && <div className="text-xs text-red-500 mt-1" role="alert">{errors.phone}</div>}
              </div>
              <div>
                <label className="block text-xs font-bold dark:text-zinc-400 text-gray-500 mb-2 transition-colors duration-500">Company / project name</label>
                <input name="company" value={form.company} onChange={handleChange} className="w-full dark:bg-zinc-900 bg-gray-100 dark:text-white text-gray-900 p-3 rounded border dark:border-white/10 border-gray-300 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:outline-none transition-shadow" autoComplete="organization" />
              </div>
              <div>
                <label className="block text-xs font-bold dark:text-zinc-400 text-gray-500 mb-2 transition-colors duration-500">Role *</label>
                <select name="role" value={form.role} onChange={handleChange} className="w-full dark:bg-zinc-900 bg-gray-100 dark:text-white text-gray-900 p-3 rounded border dark:border-white/10 border-gray-300 transition-colors duration-500" required>
                  <option value="">Select role</option>
                  <option value="Business owner">Business owner</option>
                  <option value="Founder">Founder</option>
                  <option value="Manager">Manager</option>
                  <option value="Other">Other</option>
                </select>
                {errors.role && <div className="text-xs text-red-500 mt-1">{errors.role}</div>}
              </div>
              <div>
                <label className="block text-xs font-bold dark:text-zinc-400 text-gray-500 mb-2 transition-colors duration-500">Project type *</label>
                <select name="projectType" value={form.projectType} onChange={handleChange} className="w-full dark:bg-zinc-900 bg-gray-100 dark:text-white text-gray-900 p-3 rounded border dark:border-white/10 border-gray-300 transition-colors duration-500" required>
                  <option value="">Select type</option>
                  <option value="Business website">Business website</option>
                  <option value="MVP">MVP</option>
                  <option value="Full product">Full product</option>
                  <option value="Not sure yet">Not sure yet</option>
                </select>
                {errors.projectType && <div className="text-xs text-red-500 mt-1">{errors.projectType}</div>}
              </div>
              <div>
                <label className="block text-xs font-bold dark:text-zinc-400 text-gray-500 mb-2 transition-colors duration-500">Goal *</label>
                <select name="goal" value={form.goal} onChange={handleChange} className="w-full dark:bg-zinc-900 bg-gray-100 dark:text-white text-gray-900 p-3 rounded border dark:border-white/10 border-gray-300 transition-colors duration-500" required>
                  <option value="">Select goal</option>
                  <option value="Credibility">Credibility</option>
                  <option value="Leads">Leads</option>
                  <option value="User testing">User testing</option>
                  <option value="Operations">Operations</option>
                  <option value="Other">Other</option>
                </select>
                {errors.goal && <div className="text-xs text-red-500 mt-1">{errors.goal}</div>}
              </div>
              <div>
                <label className="block text-xs font-bold dark:text-zinc-400 text-gray-500 mb-2 transition-colors duration-500">Project stage *</label>
                <select name="stage" value={form.stage} onChange={handleChange} className="w-full dark:bg-zinc-900 bg-gray-100 dark:text-white text-gray-900 p-3 rounded border dark:border-white/10 border-gray-300 transition-colors duration-500" required>
                  <option value="">Select stage</option>
                  <option value="Idea only">Idea only</option>
                  <option value="Early users">Early users</option>
                  <option value="Operational">Operational</option>
                </select>
                {errors.stage && <div className="text-xs text-red-500 mt-1">{errors.stage}</div>}
              </div>
              <div>
                <label className="block text-xs font-bold dark:text-zinc-400 text-gray-500 mb-2 transition-colors duration-500">Budget range *</label>
                <select name="budget" value={form.budget} onChange={handleChange} className="w-full dark:bg-zinc-900 bg-gray-100 dark:text-white text-gray-900 p-3 rounded border dark:border-white/10 border-gray-300 transition-colors duration-500" required>
                  <option value="">Select budget</option>
                  <option value="Less than $300">Less than $300</option>
                  <option value="$300–$700">$300–$700</option>
                  <option value="$700–$1,500">$700–$1,500</option>
                  <option value="$1,500–$3,000">$1,500–$3,000</option>
                  <option value="$3,000+">$3,000+</option>
                </select>
                {errors.budget && <div className="text-xs text-red-500 mt-1">{errors.budget}</div>}
              </div>
              <div>
                <label className="block text-xs font-bold dark:text-zinc-400 text-gray-500 mb-2 transition-colors duration-500">Timeline *</label>
                <select name="timeline" value={form.timeline} onChange={handleChange} className="w-full dark:bg-zinc-900 bg-gray-100 dark:text-white text-gray-900 p-3 rounded border dark:border-white/10 border-gray-300 transition-colors duration-500" required>
                  <option value="">Select timeline</option>
                  <option value="ASAP">ASAP</option>
                  <option value="2–4 weeks">2–4 weeks</option>
                  <option value="1–2 months">1–2 months</option>
                  <option value="Flexible">Flexible</option>
                </select>
                {errors.timeline && <div className="text-xs text-red-500 mt-1">{errors.timeline}</div>}
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-bold dark:text-zinc-400 text-gray-500 mb-2 transition-colors duration-500">Additional notes</label>
                <textarea name="notes" value={form.notes} onChange={handleChange} rows={3} className="w-full dark:bg-zinc-900 bg-gray-100 dark:text-white text-gray-900 p-3 rounded border dark:border-white/10 border-gray-300 transition-colors duration-500" />
              </div>
            </div>
            <button type="submit" disabled={submitting} className="w-full py-4 px-6 text-[13px] font-bold rounded-none transition-all duration-300 uppercase tracking-[0.3em] bg-blue-600 text-white hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2">
              {submitting ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Submitting...
                </>
              ) : (
                'Submit Project Request'
              )}
            </button>
          </form>
        ) : (
          <div className="flex flex-col items-center justify-center min-h-[300px]" role="alert" aria-live="polite">
            <h2 className="text-2xl font-bold dark:text-white text-gray-900 mb-4 transition-colors duration-500">Project request received</h2>
            <p className="dark:text-zinc-400 text-gray-500 text-center mb-2 transition-colors duration-500">If it’s a good fit, you’ll receive next steps within 24–48 hours.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default StartProject;
