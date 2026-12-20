import { Download, UserRound } from "lucide-react";
import { usePreferences } from "@/lib/preferences";

const apps = [
  ["Adobe After Effects", "/apps/adobe-after-effects.png"], ["Adobe Premiere", "/apps/adobe-premiere.png"],
  ["Adobe Photoshop", "/apps/adobe-photoshop.png"], ["Adobe Illustrator", "/apps/adobe-illustrator.png"],
  ["DaVinci Resolve Pro", "/apps/davinci-resolve.png"], ["CapCut", "/apps/capcut.png"],
  ["Canva", "/apps/canva.png"], ["Blender", "/apps/blender.png"],
];
const bio = [
  "Sou editor de vídeo e criador visual apaixonado por transformar ideias em conteúdos simples, bonitos e marcantes. Minha experiência reúne edição, motion design, direção visual e criação para redes sociais.",
  "Desde cedo, sempre fui curioso e conectado ao meio criativo. Com o tempo, passei a enxergar cada projeto como uma oportunidade de contar histórias, despertar emoções e aproximar marcas de pessoas.",
  "No lado profissional, combino criatividade, organização e atenção aos detalhes para desenvolver vídeos, campanhas e peças visuais com identidade. Busco evoluir constantemente e entregar trabalhos que tenham propósito, ritmo e impacto.",
];

export default function AboutSection() {
  const { t } = usePreferences();
  return (
    <section id="about" className="about-compact">
      <div className="section-container about-layout">
        <div>
          <h2 className="section-heading"><UserRound size={22}/> {t("Sobre mim")}</h2>
          <p>{t(bio[0])}</p>
          <details className="bio-details"><summary>{t("Ver detalhes")}</summary>{bio.slice(1).map((line) => <p key={line}>{t(line)}</p>)}</details>
          <a className="about-resume" href="/davidkaio_editor_de_video_ptbr.pdf" download><Download size={16}/> {t("Baixar currículo")}</a>
        </div>
        <div>
          <h3 className="tools-heading">{t("Ferramentas")}</h3>
          <div className="tools-grid">{apps.map(([name, logo]) => <div className="tool-tile" key={name}><img src={logo} alt="" loading="lazy"/><span>{name}</span></div>)}</div>
        </div>
      </div>
    </section>
  );
}
