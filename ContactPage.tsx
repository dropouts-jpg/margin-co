import { FormEvent, useState } from 'react';
import { Check } from 'lucide-react';

interface ContactPageProps {
  contactEmail: string;
  socialHandle: string;
}

export function ContactPage({ contactEmail, socialHandle }: ContactPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Research Feedback');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email address, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setTopic('Research Feedback');
    setMessage('');
    setError('');
    setSubmitted(false);
  };

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <div className="text-xs font-mono text-lime-accent mb-2">
            Contact
          </div>
          <h1 className="text-3xl sm:text-4xl font-semibold text-ink leading-tight">
            Reach the Margin &amp; Co. Desk
          </h1>
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed mt-4">
            Send questions about research notes, educational modules, media collaborations, or platform feedback.
          </p>

          <div className="mt-10 space-y-6 pt-8 border-t border-hairline text-sm">
            <div>
              <div className="text-xs font-mono text-ink-subtle">Editorial Email</div>
              <div className="text-ink font-mono mt-1">{contactEmail}</div>
            </div>
            <div>
              <div className="text-xs font-mono text-ink-subtle">Social</div>
              <div className="text-ink font-mono mt-1">{socialHandle}</div>
            </div>
            <div>
              <div className="text-xs font-mono text-ink-subtle">Response Window</div>
              <div className="text-ink-muted mt-1">Typically within 2 business days</div>
            </div>
          </div>

          <div className="mt-10 p-5 bg-surface border border-hairline text-xs text-ink-muted leading-relaxed">
            <span className="font-mono text-ink block mb-1.5">Important Notice</span>
            Margin &amp; Co. does not accept investment inquiries, customer deposits, or requests for private trading signals or portfolio management.
          </div>
        </div>

        <div className="lg:col-span-7 bg-surface border border-hairline p-6 sm:p-10">
          {submitted ? (
            <div className="py-12">
              <div className="inline-flex items-center justify-center w-10 h-10 bg-lime-accent text-[#070809] mb-5">
                <Check className="w-5 h-5" />
              </div>
              <h2 className="text-2xl font-semibold text-ink">
                Message received (Preview mode)
              </h2>
              <p className="text-sm text-ink-muted leading-relaxed mt-3 max-w-md">
                Thank you, {name}. Your note regarding <span className="text-ink">{topic}</span> passed validation. Because this stage is frontend-only, no external email was dispatched.
              </p>
              <button
                onClick={resetForm}
                className="mt-8 px-5 py-2.5 text-xs font-semibold border border-hairline-strong text-ink hover:border-lime-accent hover:text-lime-accent transition-colors cursor-pointer"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <label className="block">
                  <span className="text-xs font-mono text-ink-subtle">Full Name</span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Mercer"
                    className="mt-1.5 w-full h-11 px-3.5 bg-obsidian border border-hairline text-sm text-ink placeholder:text-ink-subtle focus:border-lime-accent focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="text-xs font-mono text-ink-subtle">Email Address</span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@example.com"
                    className="mt-1.5 w-full h-11 px-3.5 bg-obsidian border border-hairline text-sm text-ink placeholder:text-ink-subtle focus:border-lime-accent focus:outline-none"
                  />
                </label>
              </div>

              <label className="block">
                <span className="text-xs font-mono text-ink-subtle">Inquiry Topic</span>
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="mt-1.5 w-full h-11 px-3.5 bg-obsidian border border-hairline text-sm text-ink focus:border-lime-accent focus:outline-none cursor-pointer"
                >
                  <option>Research Feedback</option>
                  <option>Education Curriculum Question</option>
                  <option>Media &amp; Speaking</option>
                  <option>General Platform Inquiry</option>
                </select>
              </label>

              <label className="block">
                <span className="text-xs font-mono text-ink-subtle">Message</span>
                <textarea
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share context on your question or feedback..."
                  className="mt-1.5 w-full p-3.5 bg-obsidian border border-hairline text-sm text-ink placeholder:text-ink-subtle focus:border-lime-accent focus:outline-none resize-y"
                />
              </label>

              {error && (
                <p className="text-xs font-mono text-loss" role="alert">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="px-6 py-3 text-sm font-semibold bg-lime-accent text-[#070809] hover:bg-lime-accent-hover transition-colors cursor-pointer"
              >
                Submit Inquiry
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
