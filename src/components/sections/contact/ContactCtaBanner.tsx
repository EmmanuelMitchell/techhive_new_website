import { Phone } from "lucide-react";
import handGlowImage from "../../../assets/images/contact-hand-glow.jpg";
import { contactInfo } from "../../../data/contactInfo";

export default function ContactCtaBanner() {
  return (
    <section className="bg-surface-light-gray pb-20 lg:pb-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative flex flex-col items-center gap-8 overflow-hidden rounded-card-lg bg-primary-navy sm:flex-row">
          <div className="th-blob th-blob-pulse -right-10 -top-10 h-48 w-48 bg-accent-green/20" />
          <img
            src={handGlowImage}
            alt="Hand holding a glowing sphere representing cloud technology"
            className="relative h-40 w-full object-cover sm:h-full sm:w-56"
          />
          <div className="relative flex flex-1 flex-col gap-2 px-6 py-6 text-center sm:text-left">
            <h3 className="font-heading text-lg font-bold text-white sm:text-xl">
              Let&apos;s build something amazing together.
            </h3>
            <p className="text-sm text-text-light-muted">
              Partner with us to create smart, scalable, and impactful technology solutions.
            </p>
          </div>
          <div className="relative flex items-center gap-3 px-6 py-6 sm:pl-0">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary-blue to-accent-green text-white shadow-glow-blue">
              <Phone size={20} />
            </span>
            <div className="text-left">
              <p className="text-xs text-text-light-muted">Prefer to talk? Call us directly</p>
              <a
                href={contactInfo.phone.href(contactInfo.phone.lines[0])}
                className="font-heading text-base font-bold text-white transition-colors hover:text-accent-green"
              >
                {contactInfo.phone.lines[0]}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
