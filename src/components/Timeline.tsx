import s from './Timeline.module.scss';

interface TimelineItem {
  role: string;
  company: string;
  period: string;
  description: string;
  achievements: string[];
  technologies: string[];
}

interface TimelineProps {
  items: TimelineItem[];
}

export default function Timeline({ items }: TimelineProps) {
  return (
    <div className={s.wrapper}>
      <div className={s.line} />

      <div className={s.items}>
        {items.map((item, index) => (
          <div key={index} className={s.item}>
            <div className={s.dot}>
              <div className={s.dotInner} />
            </div>

            <div className={s.card}>
              <div className={s.cardHeader}>
                <div className={s.titleBlock}>
                  <h4 className={s.role}>{item.role}</h4>
                  <p className={s.company}>{item.company}</p>
                </div>
                <span className={s.period}>
                  <svg className={s.periodIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  {item.period}
                </span>
              </div>

              <p className={s.desc}>{item.description}</p>

              {item.achievements?.length > 0 && (
                <div className={s.achievements}>
                  {item.achievements.map((achievement, i) => (
                    <div key={i} className={s.achievement}>
                      <svg className={s.achievementIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <p className={s.achievementText}>{achievement}</p>
                    </div>
                  ))}
                </div>
              )}

              {item.technologies?.length > 0 && (
                <div className={s.techList}>
                  {item.technologies.map((tech, i) => (
                    <span key={i} className={s.techTag}>{tech}</span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
