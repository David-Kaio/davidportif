import { useState } from "react";
import { Instagram, Linkedin, Menu, Moon, Sun, Volume2, VolumeX, X } from "lucide-react";
import { instagramUrl, linkedinUrl, usePreferences, whatsappUrl } from "@/lib/preferences";
import WhatsAppIcon from "./WhatsAppIcon";
import LanguageFlag from "./LanguageFlag";

const links = [
  ["Sobre mim", "#about"], ["Projetos", "#works"], ["Experiência", "#experience"], ["Contato", "#contact"],
];

export default function Navbar() {
  const { language, setLanguage, theme, toggleTheme, soundEnabled, toggleSound, t } = usePreferences();
  const [open, setOpen] = useState(false);
  const go = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };
  const navLinks = links.map(([label, href]) => (
    <a data-sound key={href} href={href} onClick={(event) => { event.preventDefault(); go(href); }}>{t(label)}</a>
  ));
  return (
    <nav className="studio-nav" aria-label={t("Contato")}>
      <div className="nav-inner">
        <a href="#home" className="nav-brand" onClick={(event) => { event.preventDefault(); go("#home"); }}><span>David K</span> Visuals</a>
        <div className="nav-links">{navLinks}</div>
        <div className="nav-tools">
          <div className="nav-socials">
            <a data-sound className="whatsapp-link" href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" title="WhatsApp"><WhatsAppIcon size={20}/></a>
            <a data-sound href={instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Instagram" title="Instagram"><Instagram size={18}/></a>
            <a data-sound href={linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn"><Linkedin size={18}/></a>
          </div>
          <div className="nav-appearance">
            <button data-sound type="button" className="nav-control" onClick={toggleTheme} aria-label={t(theme === "light" ? "Ativar tema escuro" : "Ativar tema claro")} title={t(theme === "light" ? "Ativar tema escuro" : "Ativar tema claro")}>
              {theme === "light" ? <Moon size={18}/> : <Sun size={18}/>}
            </button>
            <button type="button" className="nav-control" onClick={toggleSound} aria-pressed={soundEnabled} aria-label={t(soundEnabled ? "Desativar sons" : "Ativar sons")} title={t(soundEnabled ? "Desativar sons" : "Ativar sons")}>
              {soundEnabled ? <Volume2 size={17}/> : <VolumeX size={17}/>}
            </button>
          </div>
          <div className="language-switch" data-language={language} role="group" aria-label={t("Idioma")}>
            {([["pt-BR", "BR", "Português do Brasil"], ["en-US", "US", "Inglês"]] as const).map(([lang, country, name]) => (
              <button data-sound type="button" key={lang} aria-label={t(name)} aria-pressed={language === lang} title={t(name)} onClick={() => setLanguage(lang)}><LanguageFlag country={country}/></button>
            ))}
          </div>
          <button type="button" className="nav-control menu-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={t(open ? "Fechar menu" : "Abrir menu")}>{open ? <X size={20}/> : <Menu size={20}/>}</button>
        </div>
      </div>
      {open && <div className="mobile-nav-links">{navLinks}</div>}
    </nav>
  );
}
