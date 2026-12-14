"use client";

import { useState } from "react";
import {
  DogCardIllustration,
  type DogPortraitVariant,
} from "@/components/dog-card-illustration";

const inspirationCards: Array<{
  breed: string;
  name: string;
  variant: DogPortraitVariant;
}> = [
  { breed: "Golden Retriever", name: "Sunny", variant: "retriever" },
  { breed: "French Bulldog", name: "Mochi", variant: "bulldog" },
  { breed: "Beagle", name: "Cooper", variant: "beagle" },
  { breed: "Cocker Spaniel", name: "Luna", variant: "spaniel" },
  { breed: "Dachshund", name: "Biscuit", variant: "dachshund" },
];

export function RotatingDogCards() {
  const [paused, setPaused] = useState(false);

  return (
    <section aria-label="Illustrated dog name ideas" className="dog-card-carousel">
      <div
        className="dog-card-viewport"
        data-paused={paused}
        onPointerCancel={() => setPaused(false)}
        onPointerDown={() => setPaused(true)}
        onPointerEnter={() => setPaused(true)}
        onPointerLeave={() => setPaused(false)}
        onPointerUp={() => setPaused(false)}
      >
        <div className="dog-card-track" role="list">
          {[false, true].map((duplicate) => (
            <div
              aria-hidden={duplicate || undefined}
              className="dog-card-group"
              key={duplicate ? "duplicate" : "original"}
              role="presentation"
            >
              {inspirationCards.map((card) => (
                <article
                  className="dog-inspiration-card"
                  key={card.breed}
                  role="listitem"
                >
                  <DogCardIllustration variant={card.variant} />
                  <p className="dog-card-name">{card.name}</p>
                  <p className="dog-card-breed">{card.breed}</p>
                </article>
              ))}
            </div>
          ))}
        </div>
      </div>
      <p className="dog-card-caption">A few names to get you started</p>
    </section>
  );
}
