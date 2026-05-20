import { PromotionalBannerResponseDTO } from '../types';
import { useState } from 'react';

type Props = {
  items: PromotionalBannerResponseDTO[];
};

export function BannerCarousel({ items }: Props) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!items.length) {
    return <div className="hero-banner hero-banner--empty">No banners available</div>;
  }

  const active = items[activeIndex] || items[0];

  return (
    <section className="hero-banner" aria-label="Promotional banners">
      <div className="hero-banner__media" style={{ backgroundImage: `url(${active.imageUrl})` }}>
        <div className="hero-banner__overlay" />
        <div className="hero-banner__copy">
          <span className="eyebrow">{active.title}</span>
          <h1>{active.subtitle}</h1>
          {active.targetUrl && (
            <a className="button" href={active.targetUrl}>
              Explore now
            </a>
          )}
        </div>
      </div>
      <div className="hero-banner__controls">
        {items.map((item, index) => (
          <button
            key={item.id}
            type="button"
            className={`hero-banner__dot ${index === activeIndex ? 'active' : ''}`}
            onClick={() => setActiveIndex(index)}
            aria-label={`Show banner ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
