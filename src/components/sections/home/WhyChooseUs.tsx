import { Trophy } from "lucide-react";
import IconBadge from "../../ui/IconBadge";
import SectionHeading from "../../ui/SectionHeading";
import Reveal from "../../ui/Reveal";
import controlRoomImage from "../../../assets/images/control-room-monitoring.jpg";
import { whyChooseUs, experienceBadge } from "../../../data/whyChooseUs";

export default function WhyChooseUs() {
  return (
    <section className="bg-surface-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Advantages"
          heading={
            <>
              Why Choose <span className="text-primary-blue">Tech Hive</span>
            </>
          }
          subtitle="We combine local insight, technical excellence, and a customer-first mindset to deliver solutions that drive real results."
          className="mb-14"
        />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal className="relative">
            <img
              src={controlRoomImage}
              alt="Technician monitoring global network dashboards in a dark control room"
              className="h-80 w-full rounded-card-lg object-cover shadow-card-lg sm:h-[420px]"
            />
            <div className="absolute -bottom-6 left-6 flex items-center gap-3 rounded-2xl bg-surface-white px-5 py-4 shadow-card-lg">
              <IconBadge icon={Trophy} color="orange" size="md" />
              <div>
                <p className="font-heading text-lg font-bold text-text-dark">{experienceBadge.value} {experienceBadge.title}</p>
                <p className="text-xs text-text-muted">{experienceBadge.description}</p>
              </div>
            </div>
          </Reveal>

          <div className="flex flex-col divide-y divide-surface-border">
            {whyChooseUs.map((item, i) => (
              <Reveal key={item.title} delay={i * 100} className="flex items-start gap-4 py-4 first:pt-0 last:pb-0">
                <IconBadge icon={item.icon} color="blue" size="md" />
                <div>
                  <h3 className="font-heading text-base font-bold text-text-dark">{item.title}</h3>
                  <p className="mt-1 text-sm text-text-muted">{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
