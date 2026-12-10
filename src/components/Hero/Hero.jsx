
import React, { useCallback, useEffect, useState } from 'react';

import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

import {
  AnimatePresence,
  motion,
} from 'motion/react';

import { Link } from 'react-router-dom';
import { SafeImage } from '../common/SafeImage';

import heroImageMain from '../../assets/images/hero-img.png';
import heroImageSec from '../../assets/images/hero-img-girls.png';

import './Hero.css';


const HERO_SLIDES = [
  {
    id: 'men-collection',

    kicker: 'VELOX • MEN COLLECTION',

    title: 'Style That Moves With You',

    subtitle:
      'Discover stylish and comfortable outfits made for your everyday look.',

    primaryLabel: 'Shop Now',

    primaryTo: '/collections',

    // secondaryLabel: 'Discover More',

    // secondaryHref: '#men-collection',

    image: heroImageMain,

    alt: 'Two men wearing stylish casual tracksuits from VELOX Fashion Wear',

    objectPosition: '50% 22%',
  },

  {
    id: 'women-kids-collection',

    kicker: 'VELOX • WOMEN & KIDS',

    title: 'Style for Every Moment',

    subtitle:
      'Explore beautiful styles and comfortable outfits for women and kids, made for every day.',

    primaryLabel: 'Shop Now',

    primaryTo: '/collections',

    // secondaryLabel: 'Discover More',

    // secondaryHref: '#women-kids',

    image: heroImageSec,

    alt: 'Mother and daughter wearing stylish outfits from VELOX Fashion Wear',

    objectPosition: '50% 22%',
  },
];


export const Hero = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  // Next Slide
  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  // Previous Slide
  const prevSlide = useCallback(() => {
    setActiveIndex(
      (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
    );
  }, []);


  // Preload Images
  useEffect(() => {
    HERO_SLIDES.forEach((slide) => {
      const img = new Image();
      img.src = slide.image;
    });
  }, []);


  // Automatic Slider - Every 1 Second
  useEffect(() => {
    const timer = window.setInterval(() => {
      nextSlide();
    }, 3000);

    return () => window.clearInterval(timer);
  }, [nextSlide]);


  const current = HERO_SLIDES[activeIndex];


  return (
    <section
      className="hero-section"
      aria-roledescription="carousel"
      aria-label="Featured VELOX collections"
    >

      {/* Background Slider */}

      <AnimatePresence mode="sync" initial={false}>
        <motion.div
          key={current.id}
          className="hero-slide-layer"

          initial={{
            opacity: 0,
            scale: 1.04,
          }}

          animate={{
            opacity: 1,
            scale: 1,
          }}

          exit={{
            opacity: 0,
          }}

          transition={{
            opacity: {
              duration: 0.65,
              ease: 'easeInOut',
            },

            scale: {
              duration: 0.9,
              ease: 'easeOut',
            },
          }}
        >

          <div className="hero-media">

            <SafeImage
              src={current.image}
              alt={current.alt}
              loading="eager"
              objectPosition={current.objectPosition}
            />

          </div>

        </motion.div>
      </AnimatePresence>


      {/* Background Overlay */}

      <div
        className="hero-scrim"
        aria-hidden="true"
      />


      {/* Hero Content */}

      <div className="container-shell hero-content">

        <AnimatePresence mode="wait" initial={false}>

          <motion.div
            key={`copy-${current.id}`}
            className="hero-text-block"

            initial={{
              opacity: 0,
              y: 35,
            }}

            animate={{
              opacity: 1,
              y: 0,
            }}

            exit={{
              opacity: 0,
              y: -15,
            }}

            transition={{
              duration: 0.55,
              ease: [0.16, 1, 0.3, 1],
            }}
          >

            <span className="hero-kicker">
              {current.kicker}
            </span>

            <h1 className="hero-title">
              {current.title}
            </h1>

            <p className="hero-subtitle">
              {current.subtitle}
            </p>


            {/* Buttons */}

            <div className="hero-actions">

              <Link
                to={current.primaryTo}
                className="hero-btn-primary"
              >

                <span>{current.primaryLabel}</span>

                <ArrowRight
                  size={16}
                  strokeWidth={1.75}
                  aria-hidden="true"
                />

              </Link>


              <a
                href={current.secondaryHref}
                className="hero-btn-secondary"
              >
                {current.secondaryLabel}
              </a>

            </div>

          </motion.div>

        </AnimatePresence>


        {/* Slider Controls */}

        <div className="hero-controls-bar">

          {/* Dots */}

          <div
            className="hero-dots"
            role="tablist"
            aria-label="Choose collection"
          >

            {HERO_SLIDES.map((slide, idx) => (

              <button
                key={slide.id}
                type="button"
                role="tab"

                aria-selected={idx === activeIndex}

                aria-label={`Slide ${idx + 1}: ${slide.title}`}

                className={`hero-dot-btn ${
                  idx === activeIndex
                    ? 'hero-dot-btn--active'
                    : ''
                }`}

                onClick={() => setActiveIndex(idx)}
              />

            ))}

          </div>


          {/* Navigation Arrows */}

          <div className="hero-arrows">

            <button
              type="button"
              className="hero-arrow-btn"
              aria-label="Previous slide"
              onClick={prevSlide}
            >

              <ChevronLeft
                size={18}
                strokeWidth={1.7}
                aria-hidden="true"
              />

            </button>


            <button
              type="button"
              className="hero-arrow-btn"
              aria-label="Next slide"
              onClick={nextSlide}
            >

              <ChevronRight
                size={18}
                strokeWidth={1.7}
                aria-hidden="true"
              />

            </button>

          </div>

        </div>

      </div>

    </section>
  );
};
