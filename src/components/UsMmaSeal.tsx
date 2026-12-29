interface UsMmaSealProps {
  className?: string;
}

export function UsMmaSeal({ className = 'w-24 h-24' }: UsMmaSealProps) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      role="img"
      aria-label="United States Merchant Marine Academy Seal"
    >
      <defs>
        <path
          id="sealTopArc"
          d="M 28,100 A 72,72 0 1,1 172,100"
          fill="none"
        />
        <path
          id="sealBottomArc"
          d="M 176,100 A 76,76 0 1,1 24,100"
          fill="none"
        />
      </defs>

      {/* Outer white backing & navy rim */}
      <circle cx="100" cy="100" r="98" fill="#FFFFFF" stroke="#0B2D63" strokeWidth="2.5" />
      <circle cx="100" cy="100" r="91" fill="#0B2D63" />
      <circle cx="100" cy="100" r="64" fill="#FFFFFF" stroke="#C59B27" strokeWidth="2" />

      {/* Rim text */}
      <text
        fill="#FFFFFF"
        fontSize="11.5"
        fontWeight="700"
        fontFamily="PT Sans, Arial, sans-serif"
        letterSpacing="1.35"
      >
        <textPath href="#sealTopArc" startOffset="50%" textAnchor="middle">
          UNITED STATES MERCHANT MARINE ACADEMY
        </textPath>
      </text>

      {/* Bottom text */}
      <text
        fill="#FFFFFF"
        fontSize="10.5"
        fontWeight="700"
        fontFamily="PT Sans, Arial, sans-serif"
        letterSpacing="2.2"
      >
        <textPath href="#sealBottomArc" startOffset="50%" textAnchor="middle">
          KINGS POINT
        </textPath>
      </text>

      {/* Decorative side stars */}
      <circle cx="24" cy="116" r="2.6" fill="#FFFFFF" />
      <circle cx="176" cy="116" r="2.6" fill="#FFFFFF" />

      {/* Year */}
      <text
        x="100"
        y="174"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="10"
        fontWeight="700"
        fontFamily="PT Sans, Arial, sans-serif"
        letterSpacing="1"
      >
        1943
      </text>

      {/* Laurel leaves left & right */}
      <path
        d="M54 128 C44 114, 44 92, 54 78 C58 92, 58 112, 62 128 Z"
        fill="#C59B27"
      />
      <path
        d="M146 128 C156 114, 156 92, 146 78 C142 92, 142 112, 138 128 Z"
        fill="#C59B27"
      />

      {/* Eagle crest silhouette */}
      <path
        d="M62 72 L86 64 L100 54 L114 64 L138 72 L124 80 L100 74 L76 80 Z"
        fill="#C59B27"
      />
      <circle cx="100" cy="60" r="6" fill="#FFFFFF" stroke="#0B2D63" strokeWidth="1" />
      <path d="M100 58 L106 60 L100 62 Z" fill="#C59B27" />

      {/* Central Shield */}
      <path
        d="M72 78 H128 V112 C128 131 113 144 100 150 C87 144 72 131 72 112 Z"
        fill="#FFFFFF"
        stroke="#0B2D63"
        strokeWidth="2.5"
      />
      {/* Shield stripes */}
      <rect x="75" y="96" width="8" height="32" fill="#D11124" />
      <rect x="91" y="96" width="8" height="44" fill="#D11124" />
      <rect x="107" y="96" width="8" height="44" fill="#D11124" />
      <rect x="119" y="96" width="7" height="28" fill="#D11124" />
      {/* Shield blue chief */}
      <rect x="73.5" y="79.5" width="53" height="17" fill="#0B2D63" />
      {/* Stars in chief */}
      <g fill="#FFFFFF">
        <circle cx="84" cy="88" r="1.8" />
        <circle cx="92" cy="88" r="1.8" />
        <circle cx="100" cy="88" r="1.8" />
        <circle cx="108" cy="88" r="1.8" />
        <circle cx="116" cy="88" r="1.8" />
      </g>

      {/* Gold Anchor */}
      <g stroke="#C59B27" strokeWidth="3.5" strokeLinecap="round" fill="none">
        <circle cx="100" cy="96" r="4" strokeWidth="2.5" />
        <line x1="100" y1="100" x2="100" y2="138" />
        <line x1="88" y1="109" x2="112" y2="109" />
        <path d="M84 128 C88 139, 112 139, 116 128" />
      </g>

      {/* Scroll Banner */}
      <path
        d="M66 138 Q100 150 134 138 L138 145 Q100 158 62 145 Z"
        fill="#0B2D63"
      />
      <text
        x="100"
        y="148"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="5.4"
        fontWeight="700"
        fontFamily="PT Sans, Arial, sans-serif"
        letterSpacing="0.5"
      >
        ACTA NON VERBA
      </text>
    </svg>
  );
}
