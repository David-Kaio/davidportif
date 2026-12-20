import { usePreferences } from "@/lib/preferences";

const logos = [
  { src: "/logos/bnrbet.png", name: "BNRbet" },
  { src: "/logos/logo-png.png", name: "Unimax" },
  { src: "/logos/toca-do-monstro-crop.png", name: "Toca do Monstro", className: "brand-toca" },
  { src: "/logos/insider.png", name: "Insider", className: "brand-insider" },
  { src: "/logos/death-squad-transparent.png", name: "Death Squad", className: "brand-death" },
  { src: "/logos/movimento-bora-reciclar.png", name: "Movimento Bora Reciclar" },
  { src: "/logos/lc4.png", name: "LC4" },
  { src: "/logos/ibhf.webp", name: "IBHF" },
];

export default function CompanyLogosSection() {
  const { t } = usePreferences();
  return (
    <section className="brands-section">
      <div className="section-container">
        <div className="brands-heading"><h2>{t("Marcas e empresas")}</h2></div>
        <div className="brand-marquee">
          <div className="brand-track">
            {[0, 1].map(copy => <div className="brand-group" key={copy} aria-hidden={copy === 1 || undefined}>
              {logos.map(({ src, name, className }) => (
                <div className={"brand-tile " + (className ?? "")} key={name}>
                  <img src={src} alt={copy === 0 ? name : ""} loading="lazy"/>
                </div>
              ))}
            </div>)}
          </div>
        </div>
      </div>
    </section>
  );
}
