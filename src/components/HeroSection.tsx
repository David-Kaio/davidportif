import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { ArrowDown, Download, Mail } from "lucide-react";
import { usePreferences } from "@/lib/preferences";

const HeroSection = () => {
  const reducedMotion = useReducedMotion();
  const { t, language } = usePreferences();
  const [visuals, setVisuals] = useState(false);
  const scrollTo = (selector: string) => document.querySelector(selector)?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });

  return (
    <section id="home" className="studio-hero">
      <div className="hero-atmosphere" aria-hidden="true" />
      <div className="section-container hero-layout">
        <motion.div
          className="hero-copy"
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          <p className="hero-greeting">{language === "en-US" ? "Hi, I’m" : "Prazer, eu sou"}</p>
          <h1 className="hero-title">
            <button type="button" className={"hero-name" + (visuals ? " is-visuals" : "")}
              aria-label="David Kaio / David K Visuals" aria-pressed={visuals} onClick={() => setVisuals(!visuals)}>
              <span className="hero-name-default" aria-hidden="true">David Kaio</span>
              <span className="hero-name-visuals" aria-hidden="true">David K Visuals</span>
            </button>
          </h1>
          <h2 className="hero-role">{language === "en-US" ? "Video editor and " : "Editor de vídeo e "}<mark>{language === "en-US" ? "visual creator" : "criador visual"}</mark></h2>
          <div className="hero-story">
            <p className="hero-description">{t("Transformo ideias em vídeos, campanhas e experiências visuais diretas, envolventes e feitas para prender atenção.")}</p>
          </div>
          <div className="hero-actions">
            <button data-sound type="button" onClick={() => scrollTo("#works")} className="studio-button studio-button-primary">
              {t("Ver projetos")} <ArrowDown size={19} />
            </button>
            <button data-sound type="button" onClick={() => scrollTo("#contact")} className="studio-button studio-button-outline">
              {t("Entrar em contato")} <Mail size={18} />
            </button>
            <a href="/davidkaio_editor_de_video_ptbr.pdf" download className="studio-text-link"><Download size={17} /> {t("Currículo")}</a>
          </div>
        </motion.div>
        <motion.div
          className="hero-art"
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08 }}
        >
          <div className="portrait-outline">
            <div className="portrait-crop"><img src="/minha-historia.jpg" alt={t("Retrato de David Kaio")} fetchPriority="high" /></div>
          </div>
        </motion.div>
      </div>
      <button className="hero-scroll-tab" type="button" onClick={() => scrollTo("#about")} aria-label={t("Sobre mim")}><ArrowDown size={18}/></button>
    </section>
  );
};

export default HeroSection;
