import { useState, type FormEvent } from "react";
import { ShieldCheck } from "lucide-react";
import Button from "../../ui/Button";

interface FormState {
  fullName: string;
  email: string;
  company: string;
  phone: string;
  subject: string;
  message: string;
}

const initialState: FormState = {
  fullName: "",
  email: "",
  company: "",
  phone: "",
  subject: "",
  message: "",
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(values: FormState): FormErrors {
  const errors: FormErrors = {};
  if (!values.fullName.trim()) errors.fullName = "Full name is required.";
  if (!values.email.trim()) {
    errors.email = "Email address is required.";
  } else if (!emailPattern.test(values.email)) {
    errors.email = "Enter a valid email address.";
  }
  if (!values.subject.trim()) errors.subject = "Subject is required.";
  if (!values.message.trim()) errors.message = "Message is required.";
  return errors;
}

export default function ContactForm() {
  const [values, setValues] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  function handleChange(field: keyof FormState, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setSubmitted(false);
      return;
    }

    // TODO: connect to backend / email service to actually deliver this message.
    setSubmitted(true);
    setValues(initialState);
  }

  const inputClasses =
    "w-full rounded-xl border border-surface-border bg-surface-white px-4 py-3 text-sm text-text-dark placeholder:text-text-muted/70 transition-all duration-200 focus:border-primary-blue focus:outline-none focus:ring-4 focus:ring-primary-blue/15";

  return (
    <div className="th-gradient-border rounded-card-lg bg-surface-white p-8 shadow-card">
      <h2 className="font-heading text-xl font-bold text-text-dark">Send Us a Message</h2>
      <span className="mt-2 block h-1 w-10 rounded-full bg-gradient-to-r from-primary-blue to-accent-green" />
      <p className="mt-3 text-sm text-text-muted">Fill in the form below and we&apos;ll get back to you shortly.</p>

      <form className="mt-6 flex flex-col gap-5" onSubmit={handleSubmit} noValidate>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="fullName" className="mb-1.5 block text-sm font-medium text-text-dark">
              Full Name
            </label>
            <input
              id="fullName"
              type="text"
              placeholder="Enter your full name"
              className={inputClasses}
              value={values.fullName}
              onChange={(e) => handleChange("fullName", e.target.value)}
            />
            {errors.fullName && <p className="mt-1 text-xs text-red-500">{errors.fullName}</p>}
          </div>
          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-text-dark">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              className={inputClasses}
              value={values.email}
              onChange={(e) => handleChange("email", e.target.value)}
            />
            {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="company" className="mb-1.5 block text-sm font-medium text-text-dark">
              Company / Organization
            </label>
            <input
              id="company"
              type="text"
              placeholder="Enter your company name"
              className={inputClasses}
              value={values.company}
              onChange={(e) => handleChange("company", e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-text-dark">
              Phone Number
            </label>
            <input
              id="phone"
              type="tel"
              placeholder="Enter your phone number"
              className={inputClasses}
              value={values.phone}
              onChange={(e) => handleChange("phone", e.target.value)}
            />
          </div>
        </div>

        <div>
          <label htmlFor="subject" className="mb-1.5 block text-sm font-medium text-text-dark">
            Subject
          </label>
          <input
            id="subject"
            type="text"
            placeholder="What is this regarding?"
            className={inputClasses}
            value={values.subject}
            onChange={(e) => handleChange("subject", e.target.value)}
          />
          {errors.subject && <p className="mt-1 text-xs text-red-500">{errors.subject}</p>}
        </div>

        <div>
          <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-text-dark">
            Message
          </label>
          <textarea
            id="message"
            rows={5}
            placeholder="Tell us about your project or enquiry..."
            className={inputClasses}
            value={values.message}
            onChange={(e) => handleChange("message", e.target.value)}
          />
          {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message}</p>}
        </div>

        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-2 text-xs text-text-muted">
            <ShieldCheck size={16} className="text-accent-green" />
            We respect your privacy. Your information will never be shared.
          </p>
          <Button type="submit" variant="gradient">
            Send Message
          </Button>
        </div>

        {submitted && (
          <p className="rounded-xl bg-accent-green/10 px-4 py-3 text-sm font-medium text-accent-green">
            Thanks for reaching out! Our team will get back to you within 24 hours.
          </p>
        )}
      </form>
    </div>
  );
}
