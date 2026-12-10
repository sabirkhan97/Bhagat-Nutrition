
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type TouchEvent,
  type TransitionEvent,
} from 'react';

import {
  ArrowRight,
  Award,
  Image as ImageIcon,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

import { Link } from 'react-router-dom';

import certificateData from '../data/certificateShowcase.json';
import './CertificateShowcase.css';

type Certificate = {
  id: string;
  image: string;
  alt?: string;
};

type CertificateSettings = {
  desktopWidthPercent: number;
  autoplay: boolean;
  slideIntervalSeconds: number;
  transitionSpeedMs: number;
  pauseOnHover?: boolean;
  headingSize: number;
  paragraphSize: number;
  certificatePadding: number;
  imageRadius: number;
  buttonRadius: number;
  buttonColor: string;
  backgroundColor: string | null;
  paragraphColor: string | null;
};

type CertificateConfig = {
  eyebrow: string;
  heading: string;
  headingAccent: string;
  description: string;
  buttonLabel: string;
  buttonLink: string;
  swapSides: boolean;
  certificates: Certificate[];
  settings: CertificateSettings;
};

const config = certificateData as CertificateConfig;

export default function CertificateShowcase() {
  const settings = config.settings;

  const certificates = useMemo(
    () =>
      (config.certificates ?? [])
        .filter(
          (certificate) =>
            certificate.image &&
            certificate.image.trim().length > 0
        )
        .slice(0, 10),
    []
  );

  const total = certificates.length;

  /*
   * LOOP STRUCTURE:
   *
   * [LAST CLONE, 1, 2, 3, 4, FIRST CLONE]
   *
   * This allows seamless forward and backward looping.
   */

  const slides = useMemo(() => {
    if (total <= 1) return certificates;

    return [
      certificates[total - 1],
      ...certificates,
      certificates[0],
    ];
  }, [certificates, total]);

  const [trackIndex, setTrackIndex] = useState(
    () => total > 1 ? 1 : 0
  );

  const [transitionEnabled, setTransitionEnabled] =
    useState(true);

  const [isAnimating, setIsAnimating] = useState(false);

  const [pageVisible, setPageVisible] = useState(
    () =>
      typeof document === 'undefined' ||
      !document.hidden
  );

  const [reducedMotion, setReducedMotion] =
    useState(false);

  const touchStartX = useRef<number | null>(null);

  const isAnimatingRef = useRef(false);

  const trackRef = useRef<HTMLDivElement>(null);

  const resetFrameOne = useRef<number | null>(null);
  const resetFrameTwo = useRef<number | null>(null);

  /*
   * REAL ACTIVE INDEX
   */

  const activeIndex =
    total > 1
      ? (trackIndex - 1 + total) % total
      : 0;

  /*
   * TIMING
   */

  const interval = Math.max(
    1000,
    (settings.slideIntervalSeconds || 3) * 1000
  );

  const transitionSpeed = Math.max(
    50,
    settings.transitionSpeedMs || 750
  );

  const effectiveSpeed = reducedMotion
    ? 1
    : transitionSpeed;

  /*
   * PAGE VISIBILITY
   */

  useEffect(() => {
    const handleVisibility = () => {
      setPageVisible(!document.hidden);
    };

    document.addEventListener(
      'visibilitychange',
      handleVisibility
    );

    return () => {
      document.removeEventListener(
        'visibilitychange',
        handleVisibility
      );
    };
  }, []);

  /*
   * REDUCED MOTION PREFERENCE
   * Autoplay continues, but transition is minimized.
   */

  useEffect(() => {
    const media = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    );

    const updateMotion = () => {
      setReducedMotion(media.matches);
    };

    updateMotion();

    media.addEventListener('change', updateMotion);

    return () => {
      media.removeEventListener(
        'change',
        updateMotion
      );
    };
  }, []);

  /*
   * MOVE TO ANY TRACK POSITION
   */

  const moveTo = useCallback(
    (nextIndex: number) => {
      if (
        total <= 1 ||
        isAnimatingRef.current ||
        nextIndex === trackIndex
      ) {
        return;
      }

      isAnimatingRef.current = true;

      setIsAnimating(true);
      setTransitionEnabled(true);
      setTrackIndex(nextIndex);
    },
    [total, trackIndex]
  );

  /*
   * AUTOPLAY - NEVER PAUSES ON HOVER
   */

  useEffect(() => {
    if (
      !settings.autoplay ||
      total <= 1 ||
      isAnimating ||
      !pageVisible
    ) {
      return;
    }

    const timer = window.setTimeout(() => {
      isAnimatingRef.current = true;

      setIsAnimating(true);

      setTrackIndex((current) => current + 1);
    }, interval);

    return () => window.clearTimeout(timer);
  }, [
    trackIndex,
    total,
    isAnimating,
    pageVisible,
    settings.autoplay,
    interval,
  ]);

  /*
   * SEAMLESS INFINITE LOOP RESET
   */

  const handleTransitionEnd = (
    event: TransitionEvent<HTMLDivElement>
  ) => {
    if (
      event.target !== event.currentTarget ||
      event.propertyName !== 'transform'
    ) {
      return;
    }

    let resetTo: number | null = null;

    // First slide moving backward to last clone.
    if (trackIndex === 0) {
      resetTo = total;
    }

    // Last slide moving forward to first clone.
    if (trackIndex === total + 1) {
      resetTo = 1;
    }

    // Normal slide transition.
    if (resetTo === null) {
      isAnimatingRef.current = false;
      setIsAnimating(false);
      return;
    }

    /*
     * Instantly reset track position without animation.
     * User never sees the reset.
     */

    setTransitionEnabled(false);
    setTrackIndex(resetTo);

    if (resetFrameOne.current !== null) {
      window.cancelAnimationFrame(
        resetFrameOne.current
      );
    }

    if (resetFrameTwo.current !== null) {
      window.cancelAnimationFrame(
        resetFrameTwo.current
      );
    }

    resetFrameOne.current =
      window.requestAnimationFrame(() => {
        resetFrameTwo.current =
          window.requestAnimationFrame(() => {
            if (trackRef.current) {
              void trackRef.current.offsetWidth;
            }

            setTransitionEnabled(true);

            isAnimatingRef.current = false;
            setIsAnimating(false);
          });
      });
  };

  /*
   * DOT NAVIGATION
   */

  const goTo = (index: number) => {
    if (index < 0 || index >= total) return;

    moveTo(index + 1);
  };

  /*
   * PREVIOUS / NEXT
   */

  const previousSlide = () => {
    if (total > 1) {
      moveTo(trackIndex - 1);
    }
  };

  const nextSlide = () => {
    if (total > 1) {
      moveTo(trackIndex + 1);
    }
  };

  /*
   * TOUCH SWIPE
   */

  const handleTouchStart = (
    event: TouchEvent<HTMLDivElement>
  ) => {
    touchStartX.current =
      event.changedTouches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (
    event: TouchEvent<HTMLDivElement>
  ) => {
    if (touchStartX.current === null) return;

    const endX =
      event.changedTouches[0]?.clientX;

    if (endX === undefined) return;

    const difference =
      touchStartX.current - endX;

    if (Math.abs(difference) > 45) {
      if (difference > 0) nextSlide();
      else previousSlide();
    }

    touchStartX.current = null;
  };

  /*
   * KEYBOARD SUPPORT
   */

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLDivElement>
  ) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      previousSlide();
    }

    if (event.key === 'ArrowRight') {
      event.preventDefault();
      nextSlide();
    }
  };

  /*
   * CLEANUP
   */

  useEffect(() => {
    return () => {
      if (resetFrameOne.current !== null) {
        window.cancelAnimationFrame(
          resetFrameOne.current
        );
      }

      if (resetFrameTwo.current !== null) {
        window.cancelAnimationFrame(
          resetFrameTwo.current
        );
      }
    };
  }, []);

  /*
   * JSON DESIGN SETTINGS
   */

  const sectionStyle = {
    width: `${settings.desktopWidthPercent}%`,

    '--certificate-background':
      settings.backgroundColor ?? 'var(--bg)',

    '--certificate-paragraph':
      settings.paragraphColor ?? 'var(--muted)',

    '--certificate-button':
      settings.buttonColor,

    '--certificate-heading-size':
      `${settings.headingSize}px`,

    '--certificate-paragraph-size':
      `${settings.paragraphSize}px`,

    '--certificate-padding':
      `${settings.certificatePadding}px`,

    '--certificate-radius':
      `${settings.imageRadius}px`,

    '--certificate-button-radius':
      `${settings.buttonRadius}px`,

  } as CSSProperties;

  return (
    <section
      className={`certificate-showcase ${
        config.swapSides ? 'is-swapped' : ''
      }`}
      style={sectionStyle}
      aria-label="Quality certificates"
    >
      <div className="certificate-glow" />

      <div className="certificate-inner">

        {/* CONTENT */}

        <div className="certificate-content">

          {config.eyebrow && (
            <p className="certificate-eyebrow">
              {config.eyebrow}
            </p>
          )}

          <h2 className="certificate-heading">
            {config.heading}{' '}
            <strong>{config.headingAccent}</strong>
          </h2>

          <p className="certificate-description">
            {config.description}
          </p>

          {config.buttonLabel &&
            config.buttonLink &&
            (
              config.buttonLink.startsWith('/') ? (
                <Link
                  to={config.buttonLink}
                  className="certificate-button"
                >
                  {config.buttonLabel}
                  <ArrowRight size={17} />
                </Link>
              ) : (
                <a
                  href={config.buttonLink}
                  className="certificate-button"
                >
                  {config.buttonLabel}
                  <ArrowRight size={17} />
                </a>
              )
            )}

          <div className="certificate-trust">
            <Award size={18} />
            <span>QUALITY FIRST</span>
            <i />
            <span>AUTHENTICITY MATTERS</span>
          </div>

        </div>

        {/* INFINITE CERTIFICATE SLIDER */}

        <div className="certificate-media">

          {total > 0 ? (
            <>
              <div
                className="certificate-viewport"
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                onKeyDown={handleKeyDown}
                tabIndex={0}
                aria-roledescription="carousel"
                aria-label="Certificate gallery"
              >
                <div
                  ref={trackRef}
                  className={`certificate-track ${
                    isAnimating ? 'is-moving' : ''
                  }`}
                  style={{
                    transform: `translate3d(-${
                      trackIndex * 100
                    }%, 0, 0)`,

                    transition: transitionEnabled
                      ? `transform ${effectiveSpeed}ms cubic-bezier(.22,.75,.25,1)`
                      : 'none',
                  }}
                  onTransitionEnd={handleTransitionEnd}
                >

                  {slides.map((certificate, index) => (
                    <div
                      className={`certificate-slide ${
                        index === trackIndex
                          ? 'is-active'
                          : ''
                      }`}
                      key={`${certificate.id}-${index}`}
                      aria-hidden={index !== trackIndex}
                    >
                      <img
                        src={certificate.image}
                        alt={
                          certificate.alt ||
                          'Bhagat Nutrition certificate'
                        }
                        loading={
                          index === trackIndex
                            ? 'eager'
                            : 'lazy'
                        }
                        decoding="async"
                        draggable={false}
                        onError={(event) => {
                          event.currentTarget.style.opacity = '0';

                          console.error(
                            'Certificate image failed:',
                            certificate.image
                          );
                        }}
                      />
                    </div>
                  ))}

                </div>
              </div>

              {/* SLIDER CONTROLS */}

              {total > 1 && (
                <div className="certificate-controls">

                  <button
                    type="button"
                    className="certificate-arrow"
                    onClick={previousSlide}
                    aria-label="Previous certificate"
                    disabled={isAnimating}
                  >
                    <ChevronLeft size={18} />
                  </button>

                  <div
                    className="certificate-dots"
                    role="group"
                    aria-label="Choose certificate"
                  >
                    {certificates.map(
                      (certificate, index) => (
                        <button
                          key={certificate.id}
                          type="button"
                          className={`certificate-dot ${
                            activeIndex === index
                              ? 'is-active'
                              : ''
                          }`}
                          onClick={() => goTo(index)}
                          aria-label={`Go to certificate ${index + 1}`}
                          aria-pressed={
                            activeIndex === index
                          }
                        />
                      )
                    )}
                  </div>

                  <button
                    type="button"
                    className="certificate-arrow"
                    onClick={nextSlide}
                    aria-label="Next certificate"
                    disabled={isAnimating}
                  >
                    <ChevronRight size={18} />
                  </button>

                </div>
              )}

              {/* COUNTER */}

              <div className="certificate-counter">
                <strong>
                  {String(activeIndex + 1).padStart(2, '0')}
                </strong>

                <span>/</span>

                {String(total).padStart(2, '0')}
              </div>

            </>
          ) : (

            <div className="certificate-empty">
              <div className="certificate-empty-icon">
                <ImageIcon size={42} />
              </div>

              <h3>YOUR TRUST. OUR PRIORITY.</h3>

              <p>
                Add certificate images in
                certificateShowcase.json.
              </p>
            </div>

          )}

        </div>

      </div>
    </section>
  );
}
