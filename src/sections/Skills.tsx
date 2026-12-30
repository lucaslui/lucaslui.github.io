import { useI18n } from "../i18n";
import s from "./Skills.module.scss";
import g from "../styles/globals.module.scss";

const SKILL_GROUPS = [
  { key: "backend", items: ["Python", "Node.js", "Golang", "NestJS", "FastAPI", "Express"] },
  { key: "frontend", items: ["React", "Next.js", "Vite", "JavaScript", "Typescript"] },
  { key: "database", items: ["PostgreSQL", "MongoDB", "Docker", "Kubernets", "AWS", "GCP", "Azure"] },
  { key: "integrations", items: ["LLMs", "RAG", "Agentic AI", "LangChain", "LangGraph", "REST", "GraphQL", "SOAP"] },
] as const;

const METHODOLOGIES = [
  "Agile / Scrum / Kanban",
  "Spec-Driven Development (SDD)",
  "Microservices",
  "Clean Architecture",
  "Hexagonal Architecture",
];

export default function Skills() {
  const { t } = useI18n();

  return (
    <section id="skills" className={s.skills}>
      <div className={g.sectionContainer}>
        <h3 className={s.sectionTitle}>{t("skills.title")}</h3>
        <div className={s.grid}>
          {SKILL_GROUPS.map(({ key, items }) => (
            <div key={key} className={s.card}>
              <h4 className={s.cardTitle}>{t(`skills.${key}`)}</h4>
              <div className={s.tagList}>
                {items.map((item) => (
                  <span key={item} className={s.tag}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className={s.methodologiesBanner}>
          <h4 className={s.methodologiesBannerTitle}>{t("skills.methodologies")}</h4>
          <div className={s.methodologyTagList}>
            {METHODOLOGIES.map((item) => (
              <span key={item} className={s.methodologyTag}>{item}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
