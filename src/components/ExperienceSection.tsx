import { usePreferences } from "@/lib/preferences";

const experiences = [
  { company: "THOR Limits", role: "Freelance — Produção Audiovisual", skills: ["Edição de Vídeo", "Captação de Vídeo", "Color Grading"] },
  { company: "Escola ZION", role: "Estágio — Audiovisual", skills: ["Captação de Vídeo", "Edição de Vídeo", "Produção de Conteúdo"] },
  { company: "BNRBET", role: "Auxiliar de Marketing", skills: ["Design Gráfico", "Edição de Vídeo", "Social Media", "Marketing Digital"] },
  { company: "Tardezinha Beer", role: "Freelance — Produção Audiovisual", skills: ["Captação de Vídeo", "Edição de Vídeo", "Branding"] },
  { company: "LC4", role: "Designer e editor de vídeo", skills: ["Design Gráfico", "Edição de Vídeo"] },
];

export default function ExperienceSection() {
  const { t, language } = usePreferences();
  return (
    <section id="experience" className="experience-section">
      <div className="section-container">
        <h2 className="section-heading">{language === "en-US" ? <>Professional <mark>experience</mark></> : <>Experiências <mark>profissionais</mark></>}</h2>
        <div className="experience-grid">
          {experiences.map((exp) => (
            <article className="experience-card" key={exp.company}>
              <h3>{exp.company}</h3>
              <p className="experience-role">{t(exp.role)}</p>
              <div className="experience-skills">{exp.skills.map((skill) => <span key={skill}>{t(skill)}</span>)}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
