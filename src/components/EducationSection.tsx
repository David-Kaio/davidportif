import { GraduationCap, Calendar, MapPin } from "lucide-react";
import { usePreferences } from "@/lib/preferences";

interface Education {
  id: number;
  degree: string;
  institution: string;
  location: string;
  period: string;
  status: "completed" | "in_progress";
}

const education: Education[] = [
  {
    id: 1,
    degree: "Bacharelado em Publicidade e Propaganda",
    institution: "PUC Minas",
    location: "Coração Eucarístico, MG",
    period: "Julho 2025",
    status: "in_progress",
  },
  {
    id: 2,
    degree: "Design Master",
    institution: "Escola Zion",
    location: "Contagem, MG",
    period: "Janeiro 2022 - Junho 2025",
    status: "completed",
  },
];

const EducationSection = () => {
  const { t } = usePreferences();

  return (
    <section id="education" className="bg-transparent py-24 md:py-32">
      <div className="section-container">
        <div className="text-center mb-8">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
            {t("Ficha acadêmica")}
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {education.map((edu) => (
            <div
              key={edu.id}
              className="group relative"
            >
              <div className="p-8 rounded-2xl card-gradient border border-border hover:border-primary/50 transition-all duration-300 h-full">
                <div className="flex items-start gap-4 mb-6">
                  <div className="p-3 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-background transition-colors duration-300">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  {edu.status === "in_progress" && (
                    <span className="ml-auto px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-medium">
                      {t("Em andamento")}
                    </span>
                  )}
                </div>

                <h3 className="text-xl font-display font-semibold mb-2">
                  {t(edu.degree)}
                </h3>

                <p className="text-lg text-primary/80 font-medium mb-4">
                  {edu.institution}
                </p>

                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {edu.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {t(edu.period)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
