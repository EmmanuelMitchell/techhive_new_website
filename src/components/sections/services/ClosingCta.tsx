import { Phone } from "lucide-react";
import Button from "../../ui/Button";
import IconBadge from "../../ui/IconBadge";

interface ClosingCtaProps {
  title: string;
  subtitle: string;
}

export default function ClosingCta({ title, subtitle }: ClosingCtaProps) {
  return (
    <section className="bg-surface-light-gray pb-20 lg:pb-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative flex flex-col items-center gap-6 overflow-hidden rounded-card-lg bg-primary-navy px-8 py-8 text-center sm:flex-row sm:justify-between sm:text-left">
          <div className="th-grid-pattern pointer-events-none absolute inset-0 opacity-40" />
          <div className="th-blob th-blob-pulse -right-10 -top-10 h-48 w-48 bg-primary-blue/30" />
          <div className="th-blob th-blob-pulse th-blob-delay -left-10 -bottom-10 h-48 w-48 bg-accent-green/25" />
          <div className="relative flex items-center gap-4">
            <IconBadge icon={Phone} color="gradient" size="md" />
            <div>
              <h3 className="font-heading text-lg font-bold text-white">{title}</h3>
              <p className="text-sm text-text-light-muted">{subtitle}</p>
            </div>
          </div>
          <Button to="/contact" variant="gradient" className="relative">
            Get in touch
          </Button>
        </div>
      </div>
    </section>
  );
}
