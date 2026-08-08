import { WhatsappIcon } from "../../assets/icons/SocialIcons";
import { whatsappLink } from "../../data/contactInfo";

export default function WhatsAppButton() {
  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-card-lg transition-all duration-200 hover:-translate-y-0.5 hover:shadow-glow-green sm:bottom-6 sm:right-6"
    >
      <span className="th-whatsapp-ping absolute inset-0 rounded-full bg-[#25D366]" />
      <WhatsappIcon className="relative h-7 w-7" />
    </a>
  );
}
