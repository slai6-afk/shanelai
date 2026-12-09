import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import { MediaBox } from './MediaBox';

interface Tag {
  label: string;
  variant?: 'primary' | 'secondary' | 'tertiary' | 'vibe';
}

interface Link {
  href: string;
  label: string;
}

interface CaseStudyHeroProps {
  title: string;
  description: string | ReactNode;
  mediaType: 'video' | 'image';
  mediaSrc: string;
  mediaAlt?: string;
  mediaPoster?: string;
  videoCaption?: string;
  showVideoCaption?: boolean;
  /** Masks thin letterbox bars on the video with white overlays (hero media only) */
  videoSurfaceMask?: boolean;
  descriptionLink?: Link;
  visitLink?: Link;
  secondaryLink?: Link;
  tags?: Tag[];
}

export function CaseStudyHero({
  title,
  description,
  mediaType,
  mediaSrc,
  mediaAlt,
  mediaPoster,
  videoCaption,
  showVideoCaption,
  videoSurfaceMask,
  descriptionLink,
  visitLink,
  secondaryLink,
  tags = []
}: CaseStudyHeroProps) {
  const getTagVariantClass = (variant?: Tag['variant']) => {
    switch (variant) {
      case 'primary':
        return 'case-hero-tag--primary';
      case 'vibe':
        return 'case-hero-tag--vibe';
      case 'tertiary':
      case 'secondary':
      default:
        return 'case-hero-tag--secondary';
    }
  };

  return (
    <section className="case-study-hero-section px-4 sm:px-6 md:px-12 lg:px-16">
      <MediaBox
        type={mediaType}
        src={mediaSrc}
        alt={mediaAlt}
        poster={mediaPoster}
        videoCaption={videoCaption}
        showVideoCaption={showVideoCaption}
        videoSurfaceMask={videoSurfaceMask}
      />
      <div className="case-study-hero-content-wrapper">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="case-hero-header-block"
        >
          <h1 className="case-hero-title">{title}</h1>

          <div className="case-hero-description">
            {descriptionLink ? (
              <p className="case-hero-description-text hero-description-link">
                <strong>{descriptionLink.label}</strong>
              </p>
            ) : (
              <p className="case-hero-description-text">{description}</p>
            )}
          </div>

          {(visitLink || secondaryLink) && (
            <div className="case-hero-visit-link-wrapper" style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', alignItems: 'center' }}>
              {visitLink && (
                <a
                  href={visitLink.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="case-hero-visit-link"
                >
                  {visitLink.label} →
                </a>
              )}
              {secondaryLink && (
                <a
                  href={secondaryLink.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="case-hero-visit-link"
                  style={{ fontWeight: 600 }}
                >
                  {secondaryLink.label} →
                </a>
              )}
            </div>
          )}

          {tags.length > 0 && (
            <div className="case-hero-tag-list">
              {tags.map((tag, index) => (
                <span
                  key={index}
                  className={`case-hero-tag ${getTagVariantClass(tag.variant)}`}
                >
                  {tag.label}
                </span>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
