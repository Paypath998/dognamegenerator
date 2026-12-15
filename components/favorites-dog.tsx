export function FavoritesDog() {
  return (
    <svg
      aria-hidden="true"
      className="favorites-dog"
      fill="none"
      viewBox="0 0 170 130"
    >
      <defs>
        <radialGradient id="dog-coat" cx="30%" cy="24%" r="82%">
          <stop offset="0" stopColor="#FFE5B5" />
          <stop offset=".52" stopColor="#E99A45" />
          <stop offset="1" stopColor="#9B4F23" />
        </radialGradient>
        <linearGradient id="dog-muzzle" x1="0" x2="1" y1="0" y2="1">
          <stop stopColor="#FFF1D8" />
          <stop offset="1" stopColor="#D7A475" />
        </linearGradient>
        <linearGradient id="dog-collar" x1="0" x2="1">
          <stop stopColor="#38A5A4" />
          <stop offset="1" stopColor="#176D79" />
        </linearGradient>
        <filter id="dog-shadow" height="160%" width="160%" x="-30%" y="-20%">
          <feDropShadow
            dx="0"
            dy="6"
            floodColor="#341A0E"
            floodOpacity=".35"
            stdDeviation="4"
          />
        </filter>
      </defs>
      <ellipse cx="84" cy="116" fill="#341A0E" opacity=".24" rx="54" ry="8" />
      <g className="favorites-dog-bob" filter="url(#dog-shadow)">
        <path
          className="favorites-dog-tail"
          d="M127 72c14-8 17-22 10-29-7-7-13 3-10 9 2 4 5 5 8 4"
          stroke="#B9692E"
          strokeLinecap="round"
          strokeWidth="12"
        />
        <ellipse cx="83" cy="83" fill="url(#dog-coat)" rx="44" ry="28" />
        <path d="M48 91v17m24-12v13m36-16v15m17-21v19" stroke="#9B4F23" strokeLinecap="round" strokeWidth="11" />
        <ellipse cx="72" cy="40" fill="#9B4F23" rx="12" ry="21" transform="rotate(-27 72 40)" />
        <ellipse cx="115" cy="40" fill="#9B4F23" rx="12" ry="21" transform="rotate(27 115 40)" />
        <circle cx="94" cy="46" r="32" fill="url(#dog-coat)" />
        <ellipse cx="94" cy="61" fill="url(#dog-muzzle)" rx="22" ry="15" />
        <ellipse cx="94" cy="56" fill="#3A2415" rx="7" ry="5" />
        <circle cx="82" cy="43" r="3" fill="#3A2415" />
        <circle cx="106" cy="43" r="3" fill="#3A2415" />
        <path d="M94 61v5m0 0c-4 5-9 5-12 2m12-2c4 5 9 5 12 2" stroke="#684021" strokeLinecap="round" strokeWidth="2" />
        <path d="M58 77c18 10 54 12 74 1l-2 12c-20 10-53 9-69-1z" fill="url(#dog-collar)" />
        <circle cx="94" cy="89" r="5" fill="#FFD47A" stroke="#8E5226" strokeWidth="2" />
      </g>
      <path d="m32 34 3 6 6 1-5 4 1 6-5-3-5 3 1-6-5-4 6-1z" fill="#FFD47A" />
      <circle cx="143" cy="39" r="3" fill="#FFE5B5" />
    </svg>
  );
}
