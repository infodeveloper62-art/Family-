import { useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import type { ContactFormValues } from '../types';
import { validateContactForm } from '../utils/commerce';

export function ContactPage() {
  const { notify } = useStore();
  const [values, setValues] = useState<ContactFormValues>({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormValues, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validateContactForm(values);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setSubmitted(true);
    notify('Message sent! Our team will respond shortly.', 'success');
  };

  return (
    <div className="fm-page-enter mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:py-10">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold text-mint-700">Customer Care</p>
        <h1 className="mt-1 font-display text-2xl font-bold text-ink sm:text-3xl">Contact Us</h1>
        <p className="mt-2 text-sm text-ink-muted">
          Questions about an order, bulk household restock, or payment verification? Reach our care team anytime.
        </p>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        <div className="grid gap-4 sm:grid-cols-2 lg:block lg:space-y-4 lg:col-span-5">
          {[
            {
              icon: Phone,
              title: 'Phone & WhatsApp Support',
              body: '+92 42 3578 2490 · +92 345 8811220',
            },
            {
              icon: Mail,
              title: 'Email Us',
              body: 'care@familymart.pk',
            },
            {
              icon: Clock,
              title: 'Support Hours',
              body: 'Monday – Sunday: 8:00 AM to 11:30 PM PKT',
            },
            {
              icon: MapPin,
              title: 'Flagship Hub',
              body: '42-C Main Boulevard, Gulberg III, Lahore, Pakistan',
            },
          ].map(({ icon: Icon, title, body }) => (
            <div key={title} className="fm-card flex items-start gap-4 p-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-mint-100 text-mint-800">
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <h2 className="font-display text-sm font-semibold text-ink">{title}</h2>
                <p className="mt-1 text-sm text-ink-muted">{body}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-7">
          <div className="fm-card p-6 sm:p-8">
            {submitted ? (
              <div className="py-10 text-center">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-mint-100 text-mint-700">
                  <CheckCircle2 className="h-7 w-7" />
                </span>
                <h2 className="mt-4 font-display text-xl font-bold text-ink">
                  We received your message!
                </h2>
                <p className="mt-2 text-sm text-ink-muted">
                  Thanks, {values.name}. A Family Mart specialist will reply to {values.email} within 2 hours.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setValues({ name: '', email: '', phone: '', subject: '', message: '' });
                  }}
                  className="mt-6 h-10 rounded-full bg-ink px-6 text-xs font-semibold text-white"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <h2 className="font-display text-lg font-bold text-ink">Send a Message</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="cnt-name" className="block text-xs font-semibold text-ink">
                      Your Name *
                    </label>
                    <input
                      id="cnt-name"
                      type="text"
                      value={values.name}
                      onChange={(e) => setValues((p) => ({ ...p, name: e.target.value }))}
                      className="mt-1.5 h-11 w-full rounded-xl border border-mint-200 px-4 text-sm focus:border-mint-500 focus:outline-none"
                    />
                    {errors.name && <p className="mt-1 text-xs text-rose-600">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="cnt-email" className="block text-xs font-semibold text-ink">
                      Email Address *
                    </label>
                    <input
                      id="cnt-email"
                      type="email"
                      value={values.email}
                      onChange={(e) => setValues((p) => ({ ...p, email: e.target.value }))}
                      className="mt-1.5 h-11 w-full rounded-xl border border-mint-200 px-4 text-sm focus:border-mint-500 focus:outline-none"
                    />
                    {errors.email && <p className="mt-1 text-xs text-rose-600">{errors.email}</p>}
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="cnt-phone" className="block text-xs font-semibold text-ink">
                      Phone (Optional)
                    </label>
                    <input
                      id="cnt-phone"
                      type="tel"
                      value={values.phone}
                      onChange={(e) => setValues((p) => ({ ...p, phone: e.target.value }))}
                      className="mt-1.5 h-11 w-full rounded-xl border border-mint-200 px-4 text-sm focus:border-mint-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="cnt-subject" className="block text-xs font-semibold text-ink">
                      Subject *
                    </label>
                    <input
                      id="cnt-subject"
                      type="text"
                      value={values.subject}
                      onChange={(e) => setValues((p) => ({ ...p, subject: e.target.value }))}
                      placeholder="Order help, bulk order, etc."
                      className="mt-1.5 h-11 w-full rounded-xl border border-mint-200 px-4 text-sm focus:border-mint-500 focus:outline-none"
                    />
                    {errors.subject && <p className="mt-1 text-xs text-rose-600">{errors.subject}</p>}
                  </div>
                </div>
                <div>
                  <label htmlFor="cnt-message" className="block text-xs font-semibold text-ink">
                    Message *
                  </label>
                  <textarea
                    id="cnt-message"
                    rows={4}
                    value={values.message}
                    onChange={(e) => setValues((p) => ({ ...p, message: e.target.value }))}
                    placeholder="How can we help you today?"
                    className="mt-1.5 w-full rounded-xl border border-mint-200 p-4 text-sm focus:border-mint-500 focus:outline-none"
                  />
                  {errors.message && <p className="mt-1 text-xs text-rose-600">{errors.message}</p>}
                </div>
                <button
                  type="submit"
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-ink px-7 text-sm font-semibold text-white hover:bg-mint-800"
                >
                  <Send className="h-4 w-4" />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
