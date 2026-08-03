"use client";

import Link from "next/link";
import Layout from "@/components/Layout";
import SiteImage from "@/components/SiteImage";
import SectionHeading from "@/components/SectionHeading";
import GalleryStrip from "@/components/GalleryStrip";
import TestimonialCard from "@/components/TestimonialCard";
import { useLanguage } from "@/context/LanguageContext";
import { BabyIcon, BlocksIcon, PencilIcon, BackpackIcon, CloudIcon, ArrowRightIcon } from "@/components/Icons";

const pillIcons = [BabyIcon, BlocksIcon, PencilIcon, BackpackIcon];

const homeGalleryImages = [
  "/images/classroom-rug.jpg",
  "/images/welcome-poster.jpg",
  "/images/child-pointing-chart.jpg",
  "/images/hero-playroom.jpg",
  "/images/shelf-toys.jpg",
  "/images/orange-wall-shelves.jpg",
  "/images/baby-exersaucer.jpg",
  "/images/daily-schedule.jpg"
];

export default function Home() {
  const { t } = useLanguage();
  const home = t.home;

  return (
    <Layout description={home.heroParagraph}>
      {/* Hero */}
      <section className="home-hero">
        <div className="container">
          <div className="fade-up">
            <span className="home-hero-tag">{home.eyebrowHero}</span>
            <h1>{home.titleHero}</h1>
            <h2>
              <span className="c-orange">{home.subtitlePart1}</span>{" "}
              <span className="c-teal">{home.subtitlePart2}</span>{" "}
              <span className="c-blue">{home.subtitlePart3}</span>
            </h2>
            <p className="lead">{home.heroParagraph}</p>
            <Link href="/contact" className="btn btn-primary">
              {t.common.scheduleTour}
            </Link>
          </div>

          <div className="home-hero-media fade-up delay-1">
            <SiteImage src="/images/hero-playroom.jpg" alt="ABC Care 2 playroom" />
            <div className="hero-badge">
              <strong>{home.badgeYears}</strong>
              <span>{home.badgeCaring}</span>
            </div>
            <CloudIcon className="hero-cloud" />
          </div>
        </div>
      </section>

      {/* Welcome */}
      <section className="section bg-yellow welcome-section">
        <div className="container inner">
          <span className="eyebrow">{home.welcomeEyebrow}</span>
          <h2>{home.welcomeTitle}</h2>
          <p>{home.welcomeParagraph}</p>
        </div>
      </section>

      {/* Gallery strip */}
      <section className="section bg-cream">
        <div className="container">
          <SectionHeading eyebrow={home.galleryEyebrow} title={home.galleryTitle} subtitle={home.gallerySubtitle} />
          <GalleryStrip
            items={homeGalleryImages.map((src, i) => ({ src, caption: t.gallery.captions[i] }))}
          />
          <div className="gallery-strip-footer">
            <Link href="/gallery" className="text-link">
              {t.common.seeFullGallery} <ArrowRightIcon width={16} height={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Programs / pills */}
      <section className="section bg-peach">
        <div className="container">
          <SectionHeading eyebrow={home.programsEyebrow} title={home.programsTitle} subtitle={home.programsSubtitle} />
          <div className="pill-row">
            {home.pills.map((label, i) => {
              const Icon = pillIcons[i];
              return (
                <span className="age-pill" key={label}>
                  <Icon className="pill-icon" />
                  {label}
                </span>
              );
            })}
          </div>
          <div className="programs-footer">
            <Link href="/services" className="btn btn-primary">
              {t.common.viewAllServices} <ArrowRightIcon width={18} height={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section bg-mint">
        <div className="container">
          <SectionHeading eyebrow={home.reviewsEyebrow} title={home.reviewsTitle} />
          <div className="testimonial-grid">
            {home.reviews.map((review) => (
              <TestimonialCard key={review.name} name={review.name} text={review.text} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-navy cta-section">
        <div className="container">
          <h2>{home.ctaTitle}</h2>
          <p>{home.ctaParagraph}</p>
          <Link href="/contact" className="btn btn-light">
            {t.common.scheduleTour}
          </Link>
        </div>
      </section>
    </Layout>
  );
}
