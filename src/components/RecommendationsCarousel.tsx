import { useState, useEffect, useRef, useCallback } from 'react';
import s from './RecommendationsCarousel.module.scss';

interface Recommendation {
  name: string;
  role: string;
  date: string;
  text: string;
}

interface RecommendationsCarouselProps {
  recommendations: Recommendation[];
}

export default function RecommendationsCarousel({ recommendations }: RecommendationsCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(3);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const effectiveCardsPerView = Math.min(cardsPerView, recommendations.length);
  const totalSlides = Math.ceil(recommendations.length / effectiveCardsPerView);
  const canGoPrev = currentIndex > 0;
  const canGoNext = currentIndex < totalSlides - 1;

  const updateCardsPerView = useCallback(() => {
    if (window.innerWidth < 768) setCardsPerView(1);
    else if (window.innerWidth < 1024) setCardsPerView(2);
    else setCardsPerView(3);
  }, []);

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev < totalSlides - 1 ? prev + 1 : 0));
  }, [totalSlides]);

  useEffect(() => {
    updateCardsPerView();
    window.addEventListener('resize', updateCardsPerView);
    return () => window.removeEventListener('resize', updateCardsPerView);
  }, [updateCardsPerView]);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      if (!isPaused) goToNext();
    }, 5000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPaused, goToNext]);

  const cardWidth = `calc((100% - ${(effectiveCardsPerView - 1) * 1.5}rem) / ${effectiveCardsPerView})`;

  return (
    <div className={s.wrapper} onMouseEnter={() => setIsPaused(true)} onMouseLeave={() => setIsPaused(false)}>
      <div className={s.clipper}>
        <div className={s.track} style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
          {recommendations.map((rec, index) => (
            <div key={index} className={s.slide} style={{ width: cardWidth }}>
              <div className={s.card}>
                <div className={s.cardHeader}>
                  <div className={s.avatar}>
                    <span className={s.avatarLetter}>{rec.name.charAt(0)}</span>
                  </div>
                  <div className={s.avatarInfo}>
                    <h4 className={s.name}>{rec.name}</h4>
                    <p className={s.role}>{rec.role}</p>
                    <p className={s.date}>{rec.date}</p>
                  </div>
                </div>
                <div className={s.quoteWrap}>
                  <svg className={s.quoteIcon} fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                  <p className={s.quoteText}>{rec.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {canGoPrev && (
        <button
          onClick={() => setCurrentIndex((prev) => prev - 1)}
          className={`${s.navBtn} ${s.prevBtn}`}
          aria-label="Previous recommendations"
        >
          <svg className={s.navIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
      )}

      {canGoNext && (
        <button
          onClick={() => setCurrentIndex((prev) => prev + 1)}
          className={`${s.navBtn} ${s.nextBtn}`}
          aria-label="Next recommendations"
        >
          <svg className={s.navIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      )}

      <div className={s.dots}>
        {Array.from({ length: totalSlides }).map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`${s.dotBtn} ${currentIndex === index ? s.dotActive : s.dotInactive}`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
