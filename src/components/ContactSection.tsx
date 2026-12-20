import { ArrowUpRight } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
import { usePreferences, whatsappUrl } from "@/lib/preferences";

const ContactSection = () => {
  const { t } = usePreferences();

  return (
    <section id="contact" className="bg-transparent py-24 md:py-32">
      <div className="section-container">
        <div
          className="contact-panel relative mx-auto max-w-5xl overflow-hidden px-6 py-14 text-center sm:px-10 md:py-20"
        >
          <div className="relative z-10">
            <span className="mb-4 block font-medium text-primary">{t("Contato")}</span>
            <h2 className="text-4xl font-bold md:text-5xl">{t("Vamos conversar sobre seu projeto?")}</h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">{t("Um clique já abre a conversa. Me conte sua ideia no WhatsApp e eu respondo por lá.")}</p>
            <a
              data-sound href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mx-auto mt-9 inline-flex items-center justify-center gap-3 rounded-full bg-[#25D366] px-7 py-4 font-semibold text-white shadow-[0_18px_40px_-20px_rgba(37,211,102,.8)] transition hover:bg-[#20bd5a]"
            >
              <WhatsAppIcon size={20}/>
              {t("Falar comigo no WhatsApp")}
              <ArrowUpRight className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
