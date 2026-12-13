
export default function HeroArtwork() {
  return (
    <div className="hero-artwork" aria-hidden="true">
      <div className="hero-artwork__glow" />

      <svg
        className="hero-artwork__svg"
        viewBox="0 0 600 600"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Primary gradient */}
          <linearGradient id="hero-gradient" x1="120" y1="100" x2="480" y2="490">
            <stop offset="0%" stopColor="#D9ADFF" />
            <stop offset="50%" stopColor="#B875F5" />
            <stop offset="100%" stopColor="#FF7044" />
          </linearGradient>

          <linearGradient id="hero-line" x1="100" y1="100" x2="500" y2="500">
            <stop offset="0%" stopColor="#D9ADFF" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#FF7044" stopOpacity="0.15" />
          </linearGradient>

          {/* Atmospheric lighting */}
          <radialGradient id="hero-core">
            <stop offset="0%" stopColor="#C986FF" stopOpacity="0.38" />
            <stop offset="55%" stopColor="#A66BEA" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#A66BEA" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="hero-aura">
            <stop offset="0%" stopColor="#D9ADFF" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#B875F5" stopOpacity="0" />
          </radialGradient>

          {/* Solid object materials */}
          <linearGradient id="hero-shell" x1="205" y1="190" x2="395" y2="410">
            <stop offset="0%" stopColor="#352641" />
            <stop offset="55%" stopColor="#21172D" />
            <stop offset="100%" stopColor="#100D19" />
          </linearGradient>

          <linearGradient id="hero-top" x1="215" y1="200" x2="385" y2="310">
            <stop offset="0%" stopColor="#65447B" />
            <stop offset="55%" stopColor="#392747" />
            <stop offset="100%" stopColor="#21182C" />
          </linearGradient>

          <linearGradient id="hero-left" x1="205" y1="260" x2="300" y2="405">
            <stop offset="0%" stopColor="#523467" />
            <stop offset="100%" stopColor="#171020" />
          </linearGradient>

          <linearGradient id="hero-right" x1="300" y1="260" x2="395" y2="405">
            <stop offset="0%" stopColor="#563047" />
            <stop offset="100%" stopColor="#1B101A" />
          </linearGradient>

          <linearGradient id="hero-inner" x1="250" y1="250" x2="350" y2="360">
            <stop offset="0%" stopColor="#32213F" />
            <stop offset="100%" stopColor="#120F19" />
          </linearGradient>

          <linearGradient id="hero-mark" x1="270" y1="265" x2="335" y2="340">
            <stop offset="0%" stopColor="#F0D5FF" />
            <stop offset="45%" stopColor="#C986FF" />
            <stop offset="100%" stopColor="#FF754F" />
          </linearGradient>

          <filter id="hero-shadow" x="140" y="150" width="320" height="330">
            <feGaussianBlur stdDeviation="22" />
          </filter>

          <filter id="hero-glow" x="220" y="220" width="160" height="160">
            <feGaussianBlur stdDeviation="12" />
          </filter>
        </defs>

        {/* Ambient background */}

        <circle cx="300" cy="300" r="230" fill="url(#hero-core)" />

        <circle
          cx="300"
          cy="300"
          r="100"
          fill="url(#hero-aura)"
          opacity="0.35"
        />

        {/* Orbital system - existing animation hooks preserved */}

        <circle
          className="hero-orbit hero-orbit--outer"
          cx="300"
          cy="300"
          r="245"
          stroke="url(#hero-line)"
          strokeWidth="1"
          strokeDasharray="3 12"
        />

        <circle
          className="hero-orbit hero-orbit--middle"
          cx="300"
          cy="300"
          r="190"
          stroke="#D9ADFF"
          strokeOpacity="0.18"
          strokeWidth="1"
        />

        <circle
          className="hero-orbit hero-orbit--inner"
          cx="300"
          cy="300"
          r="145"
          stroke="url(#hero-gradient)"
          strokeOpacity="0.5"
          strokeWidth="1.2"
          strokeDasharray="70 18 12 18"
        />

        {/* Simplified outer architectural frame */}

        <path
          d="M300 94 L478 197 V403 L300 506 L122 403 V197 Z"
          stroke="url(#hero-line)"
          strokeOpacity="0.52"
          strokeWidth="1.1"
        />

        <path
          d="M300 130 L448 215 V385 L300 470 L152 385 V215 Z"
          stroke="#D9ADFF"
          strokeOpacity="0.12"
          strokeWidth="1"
        />

        {/* Minimal structural alignment */}

        <path
          d="M300 94 V130 M478 197 L448 215 M478 403 L448 385 M300 506 V470 M122 403 L152 385 M122 197 L152 215"
          stroke="url(#hero-line)"
          strokeOpacity="0.4"
        />

        {/* Object shadow */}

        <path
          d="M300 185 L405 245 V365 L300 425 L195 365 V245 Z"
          fill="#000000"
          opacity="0.7"
          filter="url(#hero-shadow)"
        />

        {/* Main 3D architectural object */}

        <g className="hero-core">

          {/* Lower dimensional extrusion */}

          <path
            d="M205 250 L300 305 L395 250 V365 L300 425 L205 365 Z"
            fill="#100D18"
            stroke="#A66BEA"
            strokeOpacity="0.4"
            strokeWidth="1"
          />

          <path
            d="M205 350 L300 405 L395 350 V365 L300 425 L205 365 Z"
            fill="#0C0A12"
          />

          {/* Main solid body */}

          <path
            d="M300 190 L405 250 V350 L300 410 L195 350 V250 Z"
            fill="url(#hero-shell)"
            stroke="url(#hero-gradient)"
            strokeWidth="1.5"
          />

          {/* Top surface */}

          <path
            d="M300 190 L405 250 L300 310 L195 250 Z"
            fill="url(#hero-top)"
          />

          {/* Left and right dimensional faces */}

          <path
            d="M195 250 L300 310 V410 L195 350 Z"
            fill="url(#hero-left)"
          />

          <path
            d="M405 250 L300 310 V410 L405 350 Z"
            fill="url(#hero-right)"
          />

          {/* Surface reflections */}

          <path
            d="M300 190 L405 250"
            stroke="#E8CEFF"
            strokeOpacity="0.7"
            strokeWidth="1.5"
          />

          <path
            d="M195 250 L300 310"
            stroke="#D9ADFF"
            strokeOpacity="0.5"
            strokeWidth="1.2"
          />

          <path
            d="M405 250 L300 310"
            stroke="#FF997B"
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />

          <path
            d="M195 350 L300 410 L405 350"
            stroke="#D9ADFF"
            strokeOpacity="0.2"
          />

          {/* Inner recessed chamber */}

          <path
            d="M300 230 L365 267 V343 L300 380 L235 343 V267 Z"
            fill="url(#hero-inner)"
            stroke="url(#hero-gradient)"
            strokeWidth="1.4"
            strokeOpacity="0.75"
          />

          {/* Recessed top plane */}

          <path
            d="M300 230 L365 267 L300 305 L235 267 Z"
            fill="#4B315C"
            fillOpacity="0.65"
          />

          {/* Inner chamber sides */}

          <path
            d="M235 267 L300 305 V380 L235 343 Z"
            fill="#281B35"
          />

          <path
            d="M365 267 L300 305 V380 L365 343 Z"
            fill="#2B1B28"
          />

          {/* Central illuminated core */}

          <circle
            cx="300"
            cy="305"
            r="43"
            fill="url(#hero-aura)"
            filter="url(#hero-glow)"
          />

          <path
            d="M300 258 L343 283 L343 327 L300 352 L257 327 V283 Z"
            fill="#17111F"
            stroke="#C986FF"
            strokeOpacity="0.35"
            strokeWidth="1"
          />

          {/* Signature A-shaped mark */}

          <path
            d="M300 268 L337 333 H319 L300 298 L281 333 H263 Z"
            fill="url(#hero-mark)"
          />

          <path
            d="M300 268 L300 298"
            stroke="#FFFFFF"
            strokeOpacity="0.55"
            strokeWidth="1"
          />

          {/* Subtle core highlights */}

          <circle cx="300" cy="190" r="2.5" fill="#EAD2FF" />
          <circle cx="405" cy="250" r="2" fill="#FF997B" />
          <circle cx="195" cy="250" r="2" fill="#D9ADFF" />

        </g>

        {/* Orbital reference markers */}

        <circle cx="300" cy="55" r="4.5" fill="#D9ADFF" />
        <circle cx="300" cy="55" r="10" stroke="#C986FF" strokeOpacity="0.25" />

        <circle cx="545" cy="300" r="4.5" fill="#FF7044" />
        <circle cx="545" cy="300" r="10" stroke="#FF7044" strokeOpacity="0.25" />

        <circle cx="130" cy="430" r="3.5" fill="#C986FF" />
        <circle cx="470" cy="120" r="2.5" fill="#FFFFFF" />
        <circle cx="105" cy="260" r="2.5" fill="#FF7044" />

        {/* Technical reference lines */}

        <path
          d="M300 55 V20 M545 300 H580 M130 430 L105 455"
          stroke="url(#hero-line)"
          strokeOpacity="0.65"
          strokeWidth="1"
        />

      </svg>

      <div className="hero-artwork__label hero-artwork__label--top">
        <span>01 /</span> CREATIVE ENGINEERING
      </div>

      <div className="hero-artwork__label hero-artwork__label--bottom">
        DIGITAL SYSTEMS — BUILT WITH INTENT
      </div>

      <div className="hero-artwork__coordinate">
        V / 001
      </div>
    </div>
  );
}
