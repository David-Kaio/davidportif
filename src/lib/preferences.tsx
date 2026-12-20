import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";

export type Language = "pt-BR" | "en-US";
type Theme = "light" | "dark";

const english: Record<string, string> = {
  "Designer e editor de vídeo": "Designer and video editor",
  "Experiências profissionais": "Professional experience", "Ficha acadêmica": "Academic record",
  "Sobre mim": "About me", "Projetos": "Projects", "Experiência": "Experience", "Contato": "Contact",
  "Portfólio autoral": "Creative portfolio", "PORTFÓLIO AUTORAL": "CREATIVE PORTFOLIO",
  "Editor de vídeo e criador visual": "Video editor and visual creator",
  "Transformo ideias em vídeos, campanhas e experiências visuais diretas, envolventes e feitas para prender atenção.": "I turn ideas into engaging videos, campaigns and visual experiences designed to capture attention.",
  "Ver projetos": "View projects", "Entrar em contato": "Get in touch", "Currículo": "Resume",
  "Edição de vídeo": "Video editing", "Motion design": "Motion design", "Publicidade": "Advertising",
  "Direção visual": "Visual direction", "Social media": "Social media", "3D": "3D",
  "Áreas de atuação": "Areas of expertise", "Retrato de David Kaio": "Portrait of David Kaio",
  "DAVID KAIO / RETRATO": "DAVID KAIO / PORTRAIT", "ROLE PARA EXPLORAR": "SCROLL TO EXPLORE",
  "Baixar currículo": "Download resume",
  "Sou editor de vídeo e criador visual apaixonado por transformar ideias em conteúdos simples, bonitos e marcantes. Minha experiência reúne edição, motion design, direção visual e criação para redes sociais.": "I am a video editor and visual creator passionate about turning ideas into clear, memorable content. My experience spans editing, motion design, visual direction and social content.",
  "Desde cedo, sempre fui curioso e conectado ao meio criativo. Com o tempo, passei a enxergar cada projeto como uma oportunidade de contar histórias, despertar emoções e aproximar marcas de pessoas.": "My early curiosity for creative work grew into an interest in telling stories, inspiring emotion and bringing brands closer to people.",
  "No lado profissional, combino criatividade, organização e atenção aos detalhes para desenvolver vídeos, campanhas e peças visuais com identidade. Busco evoluir constantemente e entregar trabalhos que tenham propósito, ritmo e impacto.": "I combine creativity, organization and attention to detail to create distinctive videos, campaigns and visual pieces with purpose, rhythm and impact.",
  "Ferramentas": "Tools", "Marcas e empresas": "Brands and companies",
  "Experiência aplicada em projetos reais.": "Experience across real projects.",
  "Vitrine de Vídeos": "Video showcase", "Vitrine de Design": "Design showcase",
  "Uma galeria com os projetos publicados no YouTube. Escolha qualquer vídeo para assistir diretamente no próprio cartão.": "Explore projects published on YouTube. Select a video to watch it directly in its card.",
  "Assistir no portfólio": "Watch in portfolio", "Arraste para o lado ou use as setas para ver os próximos vídeos.": "Swipe or use the arrows to explore more videos.",
  "Trabalhos de design, direção de arte e conteúdo visual. Clique em qualquer peça para abrir a galeria.": "Design, art direction and visual content. Select any piece to open the gallery.",
  "Ver imagens anteriores": "Previous images", "Ver próximas imagens": "Next images", "Imagem": "Image",
  "Fechar imagem": "Close image", "Post interativo": "Interactive post", "Arraste para o lado": "Swipe sideways",
  "Design anterior": "Previous design", "Próximo design": "Next design",
  "Histórico Profissional": "Professional experience", "Atual": "Current", "Ver detalhes": "View details",
  "Do estágio ao freelance para grandes marcas — uma trajetória de mais de 2 anos construindo histórias visuais, dominando ferramentas e entregando resultados que conectam marcas ao seu público.": "Over two years of experience, from internships to freelance work, creating visual stories that connect brands with their audiences.",
  "Formação": "Education", "Formação Acadêmica": "Education and training",
  "Base teórica sólida combinada com formação técnica especializada — o alicerce que sustenta cada projeto.": "Academic study and specialized technical training support every project.",
  "Em andamento": "In progress", "Bacharelado em Publicidade e Propaganda": "Bachelor’s in Advertising",
  "Vamos conversar sobre seu projeto?": "Let’s talk about your project?",
  "Um clique já abre a conversa. Me conte sua ideia no WhatsApp e eu respondo por lá.": "Tell me about your idea on WhatsApp and I’ll get back to you there.",
  "Falar comigo no WhatsApp": "Message me on WhatsApp",
  "Todos os direitos reservados.": "All rights reserved.", "Feito com": "Made with", "e muita criatividade": "and plenty of creativity",
  "Abrir menu": "Open menu", "Fechar menu": "Close menu", "Ativar tema escuro": "Switch to dark theme", "Ativar tema claro": "Switch to light theme",
  "Português do Brasil": "Brazilian Portuguese", "Inglês": "English",
  "Ativar sons": "Enable sounds", "Desativar sons": "Mute sounds",
  "Idioma": "Language",
  "Freelance — Produção Audiovisual": "Freelance — Audiovisual Production",
  "Estágio — Audiovisual": "Internship — Audiovisual", "Auxiliar de Marketing": "Marketing Assistant",
  "Maio 2025 - Presente": "May 2025 – Present", "Abril 2023 - Presente": "April 2023 – Present",
  "Março 2024 - Dezembro 2024": "March 2024 – December 2024", "Junho 2024 - Agosto 2024": "June 2024 – August 2024",
  "Julho 2025": "July 2025", "Janeiro 2022 - Junho 2025": "January 2022 – June 2025",
  "Captação de Vídeo": "Video capture", "Produção de Conteúdo": "Content production",
  "Design Gráfico": "Graphic design", "Edição de Vídeo": "Video editing",
  "Produção de +10 vídeos mensais adaptados para 4 plataformas diferentes (Instagram, TikTok, YouTube e LinkedIn). Atuação completa no registro e pós-produção, com atenção à estética, ritmo e propósito comunicacional de cada peça.": "Produced 10+ videos monthly for Instagram, TikTok, YouTube and LinkedIn, handling filming and post-production with attention to style, rhythm and communication goals.",
  "Mais de 2 anos liderando a produção audiovisual da unidade, com +200 conteúdos entregues entre vídeos institucionais, cobertura de eventos e materiais para redes sociais. Responsável por todo o fluxo: captação, edição e finalização.": "Led audiovisual production for over two years, delivering 200+ institutional videos, event coverage pieces and social assets across filming, editing and finishing.",
  "Gestão de 3 redes sociais com produção de +50 artes visuais e 30 vídeos durante o período. Comunicação criativa e estratégica que contribuiu para o crescimento da presença digital da marca.": "Managed three social channels and produced 50+ visual assets and 30 videos, supporting the brand’s digital presence through creative communication.",
  "Projeto de 3 meses com entrega de 15 peças audiovisuais focadas em storytelling e identidade de marca. Captação em eventos ao vivo e edição com narrativas atrativas para engajamento nas redes.": "Delivered 15 audiovisual pieces over three months, combining live event filming and editing with brand storytelling for social audiences.",
};

type Preferences = {
  language: Language; theme: Theme; setLanguage: (language: Language) => void;
  toggleTheme: () => void; t: (text: string) => string;
  soundEnabled: boolean; toggleSound: () => void;
};
const Context = createContext<Preferences | null>(null);

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("pt-BR");
  const languageTimer = useRef<number | undefined>(undefined);
  const setLanguage = (next: Language) => {
    if (next === language) return;
    document.documentElement.classList.remove("language-changing");
    void document.documentElement.offsetWidth;
    document.documentElement.classList.add("language-changing");
    window.clearTimeout(languageTimer.current);
    languageTimer.current = window.setTimeout(() => document.documentElement.classList.remove("language-changing"), 650);
    setLanguageState(next);
  };
  useEffect(() => () => {
    window.clearTimeout(languageTimer.current);
    document.documentElement.classList.remove("language-changing");
  }, []);
  const [theme, setTheme] = useState<Theme>("light");
  const [soundEnabled, setSoundEnabled] = useState(true);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.lang = language;
  }, [theme, language]);
  return <Context.Provider value={{
    language, theme, setLanguage, soundEnabled,
    toggleSound: () => setSoundEnabled((value) => !value),
    toggleTheme: () => setTheme((value) => value === "light" ? "dark" : "light"),
    t: (text) => language === "en-US" ? english[text] ?? text : text,
  }}>{children}</Context.Provider>;
}

export function usePreferences() {
  const context = useContext(Context);
  if (!context) throw new Error("PreferencesProvider is required");
  return context;
}

export const whatsappUrl = "https://wa.me/5531998171242?text=Ol%C3%A1%21%20Vi%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20conversar%20sobre%20um%20projeto.";
export const linkedinUrl = "https://www.linkedin.com/in/david-kaio-36278725b/";
export const instagramUrl = "https://www.instagram.com/davidk.visuals/";
