"use client";

import { useState } from "react";
import { DogPhotoImage } from "@/components/dog-photo";
import { inspirationDogPhotos } from "@/lib/dog-photos";

export function RotatingDogCards() {
  const [paused, setPaused] = useState(false);

  return (
    <section aria-label="Dog name ideas with real dogs" className="dog-card-carousel">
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
              {inspirationDogPhotos.map((card) => (
                <article
                  className="dog-inspiration-card"
                  key={`${duplicate ? "copy" : "original"}-${card.breed}`}
                  role="listitem"
                >
                  <DogPhotoImage
                    className="dog-card-photo"
                    photo={card}
                    sizes="172px"
                  />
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
