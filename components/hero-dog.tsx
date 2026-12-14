type HeroDogProps = {
  hopping: boolean;
};

export function HeroDog({ hopping }: HeroDogProps) {
  return (
    <div className="hero-dog-scene">
      <span aria-hidden="true" className="floating-chip floating-chip-biscuit">
        Biscuit
      </span>
      <span aria-hidden="true" className="floating-chip floating-chip-luna">
        Luna
      </span>
      <span aria-hidden="true" className="floating-heart floating-heart-one">
        ♥
      </span>
      <span aria-hidden="true" className="floating-heart floating-heart-two">
        ♥
      </span>
      <svg
        aria-label="Illustration of a happy golden dog with a wagging tail"
        className="hero-dog-svg"
        role="img"
        viewBox="0 0 360 330"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="dog-body-gradient" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#F8CB7E" />
            <stop offset="1" stopColor="#D98338" />
          </linearGradient>
          <linearGradient id="dog-face-gradient" x1="0" x2="0.9" y1="0" y2="1">
            <stop offset="0" stopColor="#FFE5B3" />
            <stop offset="1" stopColor="#F4B964" />
          </linearGradient>
          <radialGradient id="dog-muzzle-gradient" cx="45%" cy="35%" r="70%">
            <stop offset="0" stopColor="#FFF8EC" />
            <stop offset="1" stopColor="#EBC994" />
          </radialGradient>
          <filter
            height="150%"
            id="dog-shadow"
            width="150%"
            x="-25%"
            y="-20%"
          >
            <feGaussianBlur in="SourceAlpha" stdDeviation="5" />
            <feOffset dy="7" />
            <feComponentTransfer>
              <feFuncA slope="0.18" type="linear" />
            </feComponentTransfer>
            <feMerge>
              <feMergeNode />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <ellipse
          cx="181"
          cy="302"
          fill="#9E6330"
          opacity="0.12"
          rx="102"
          ry="15"
        />
        <g
          className={`hero-dog-motion${hopping ? " is-hopping" : ""}`}
          filter="url(#dog-shadow)"
        >
          <g className="hero-dog-tail">
            <path
              d="M225 215c42-10 52-43 75-38 17 4 14 23 0 27-16 5-23-4-31 6-8 9-17 26-38 34z"
              fill="url(#dog-body-gradient)"
            />
            <path
              d="M284 182c12-5 20 1 19 9-1 6-8 10-17 9"
              fill="none"
              opacity=".3"
              stroke="#FFF1D8"
              strokeLinecap="round"
              strokeWidth="5"
            />
          </g>
          <path
            d="M117 231c-5 22-4 42 3 58 6 13 25 13 30 1l8-51zm76 2 4 55c1 14 21 18 29 6 11-17 12-39 6-62z"
            fill="url(#dog-body-gradient)"
          />
          <ellipse
            cx="173"
            cy="213"
            fill="url(#dog-body-gradient)"
            rx="78"
            ry="64"
          />
          <ellipse cx="145" cy="287" fill="#F9DDAE" rx="24" ry="12" />
          <ellipse cx="217" cy="287" fill="#F9DDAE" rx="25" ry="12" />
          <path
            d="M116 214c-19 4-28 19-25 34 3 12 17 18 28 11 8-5 11-21 7-35zm111 0c19 4 28 19 25 34-3 12-17 18-28 11-8-5-11-21-7-35z"
            fill="#E9A64F"
          />
          <g className="hero-dog-head">
            <path
              d="M111 104c-33-15-45 16-38 49 6 28 20 39 38 31 12-6 15-61 0-80zm113 0c33-15 45 16 38 49-6 28-20 39-38 31-12-6-15-61 0-80z"
              fill="#C96A24"
            />
            <path
              d="M118 91c15-23 42-34 61-34s46 11 61 34c14 21 16 55 5 78-14 29-40 44-66 44s-52-15-66-44c-11-23-9-57 5-78z"
              fill="url(#dog-face-gradient)"
            />
            <path
              d="M120 159c10-21 29-27 44-19 8 4 13 13 17 20 4-7 9-16 17-20 15-8 34-2 44 19 4 9 2 24-7 33-13 13-34 18-54 18s-41-5-54-18c-9-9-11-24-7-33z"
              fill="url(#dog-muzzle-gradient)"
            />
            <g className="hero-dog-eyes">
              <ellipse cx="139" cy="127" fill="#3A2415" rx="8" ry="11" />
              <ellipse cx="221" cy="127" fill="#3A2415" rx="8" ry="11" />
              <circle cx="142" cy="123" fill="#FFFDF9" r="2.6" />
              <circle cx="224" cy="123" fill="#FFFDF9" r="2.6" />
            </g>
            <ellipse cx="180" cy="159" fill="#3A2415" rx="13" ry="9" />
            <path
              d="M180 168c-1 10-10 14-18 10m18-10c1 10 10 14 18 10"
              fill="none"
              stroke="#8E4B2B"
              strokeLinecap="round"
              strokeWidth="4"
            />
            <path
              d="M105 145c7 3 12 7 15 13m120-13c-7 3-12 7-15 13"
              fill="none"
              opacity=".48"
              stroke="#D97961"
              strokeLinecap="round"
              strokeWidth="5"
            />
            <path
              d="M131 84c15-14 31-20 49-20"
              fill="none"
              opacity=".5"
              stroke="#FFF9EC"
              strokeLinecap="round"
              strokeWidth="6"
            />
          </g>
          <path
            d="M114 216c19 12 42 18 66 18s47-6 66-18v15c-18 13-41 19-66 19s-48-6-66-19z"
            fill="#1F8A8C"
          />
          <circle cx="180" cy="248" fill="#F2A950" r="8" />
        </g>
      </svg>
    </div>
  );
}
