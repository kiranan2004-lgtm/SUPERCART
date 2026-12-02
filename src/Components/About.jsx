import React from 'react'

const About = () => {
  return (
    <main className="supercart-about">
      <section className="supercart-about__hero">
        <div className="supercart-about__copy">
          <div className="supercart-about__brand" aria-label="Supercart">
            <span className="supercart-about__brand-icon" aria-hidden="true">
              <svg viewBox="0 0 48 48" fill="none">
                <path
                  d="M7 10h5l4.2 21.1a4 4 0 0 0 3.9 3.2h17.1a4 4 0 0 0 3.9-3.1L44 18H15"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M19 23h18M21 28h14"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <circle cx="21" cy="40" r="2.5" fill="currentColor" />
                <circle cx="37" cy="40" r="2.5" fill="currentColor" />
                <path
                  d="m31 6 1.8 3.7 4.1.6-3 2.9.7 4.1-3.6-1.9-3.7 1.9.7-4.1-3-2.9 4.1-.6L31 6Z"
                  fill="#FFB547"
                />
              </svg>
            </span>
            <span className="supercart-about__brand-name">
              super<span>cart</span>
            </span>
          </div>

          <p className="supercart-about__eyebrow">A LITTLE ABOUT US</p>
          <h1>
            Good finds.
            <br />
            <span>Great everyday.</span>
          </h1>
          <p className="supercart-about__description">
            Supercart brings the things you love together in one simple place.
            Explore thoughtfully picked essentials, discover something new, and
            enjoy a smoother way to shop.
          </p>
          <div className="supercart-about__promise">
            <span className="supercart-about__promise-mark" aria-hidden="true">
              ✓
            </span>
            Easy browsing <span aria-hidden="true">·</span> Great picks{' '}
            <span aria-hidden="true">·</span> Shopping made simple
          </div>
        </div>

        <div className="supercart-about__visual" aria-hidden="true">
          <div className="supercart-about__visual-glow" />
          <div className="supercart-about__orbit supercart-about__orbit--outer" />
          <div className="supercart-about__orbit supercart-about__orbit--inner" />
          <div className="supercart-about__bag">
            <span className="supercart-about__bag-handle" />
            <span className="supercart-about__bag-logo">
              <svg viewBox="0 0 48 48" fill="none">
                <path
                  d="M7 10h5l4.2 21.1a4 4 0 0 0 3.9 3.2h17.1a4 4 0 0 0 3.9-3.1L44 18H15"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M19 23h18M21 28h14"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <circle cx="21" cy="40" r="2.5" fill="currentColor" />
                <circle cx="37" cy="40" r="2.5" fill="currentColor" />
              </svg>
            </span>
          </div>
          <span className="supercart-about__spark supercart-about__spark--one">✦</span>
          <span className="supercart-about__spark supercart-about__spark--two">✦</span>
          <div className="supercart-about__note">
            <span className="supercart-about__note-dot" />
            Your next favorite is here
          </div>
        </div>
      </section>

      <section className="supercart-about__values" aria-label="What makes Supercart">
        <article className="supercart-about__value">
          <span className="supercart-about__value-number">01</span>
          <h2>All in one place</h2>
          <p>Everyday essentials and fresh finds, together in one easy-to-explore store.</p>
        </article>
        <article className="supercart-about__value">
          <span className="supercart-about__value-number">02</span>
          <h2>Made for discovery</h2>
          <p>Browse by category, find what fits your style, and keep exploring.</p>
        </article>
        <article className="supercart-about__value">
          <span className="supercart-about__value-number">03</span>
          <h2>Simple by design</h2>
          <p>A clean, friendly shopping experience that keeps the focus on you.</p>
        </article>
      </section>
    </main>
  )
}

export default About
