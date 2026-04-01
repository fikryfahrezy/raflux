"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { ListingCard } from "./listing-card";
import { getHomepageListings } from "../lib/mock-listings";

const statCards = [
  { label: "Active raffles", value: "25 live drops" },
  { label: "Tickets moving", value: "1.4k today" },
  { label: "Chain", value: "Base mainnet" },
];

export function Homepage() {
  const [showIntro, setShowIntro] = useState(true);
  const [progress, setProgress] = useState(0);
  const listings = getHomepageListings();

  useEffect(() => {
    const interval = window.setInterval(() => {
      setProgress((current) => {
        if (current >= 28) {
          window.clearInterval(interval);
          return current;
        }

        return current + 1;
      });
    }, 45);

    const timeout = window.setTimeout(() => {
      setShowIntro(false);
    }, 1800);

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(timeout);
    };
  }, []);

  return (
    <div className="shell homepage">
      <AnimatePresence>
        {showIntro ? (
          <motion.div
            key="intro"
            className="intro-overlay"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.45 } }}
          >
            <div className="intro-overlay__content">
              <div className="intro-overlay__eyebrow">Where NFT dreams come true</div>
              <motion.div
                className="intro-overlay__ring"
                animate={{ scale: [1, 1.04, 1], opacity: [0.9, 1, 0.92] }}
                transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1.8 }}
              >
                {progress}%
              </motion.div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <section className="hero glass-panel" id="hero">
        <div className="hero__layout">
          <div>
            <p className="hero__eyebrow">Where NFT dreams come true</p>
            <motion.h1
              className="hero__title"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
            >
              Raffle the <span>next collectible</span> moment.
            </motion.h1>
            <motion.p
              className="hero__copy"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.28 }}
            >
              Raflux turns listings, culture, and token-native drops into a sharp,
              high-contrast landing experience built around live raffle energy on Base.
              This clone keeps the brand shell, conversion path, and listing-first visual
              rhythm of the public site while staying maintainable in-repo.
            </motion.p>
            <motion.div
              className="hero__actions"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.4 }}
            >
              <a className="button-primary" href="#listings">
                Explore Listings
              </a>
              <a className="button-secondary" href="#parity-notes">
                Review Clone Notes
              </a>
            </motion.div>
          </div>

          <motion.div
            className="hero__stats"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75, ease: "easeOut", delay: 0.24 }}
          >
            {statCards.map((card) => (
              <div className="stat-card glass-panel" key={card.label}>
                <div className="stat-card__label">{card.label}</div>
                <div className="stat-card__value">{card.value}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="showcase" id="listings">
        <div className="showcase__header">
          <div>
            <p className="hero__eyebrow">Listings showcase</p>
            <h2 className="section-title">Open raffles and featured drops</h2>
          </div>
          <p className="section-copy">
            A mock-first data adapter feeds the homepage card grid, keeping the clone stable
            while preserving the live site&apos;s image-led marketplace feel.
          </p>
        </div>
        <div className="showcase__grid">
          {listings.map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      </section>

      <section className="parity-note glass-panel" id="parity-notes">
        <p>
          The current implementation focuses on shell parity, CTA prominence, motion cues,
          and responsive listing presentation. Remaining known differences are documented in
          the clone notes so the next pass can address asset-perfect matching and live data
          wiring without destabilizing the baseline.
        </p>
      </section>
    </div>
  );
}
