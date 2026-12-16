import React from "react";

type ArtProps = {
  className?: string;
};

export function PixelLogo({ className }: ArtProps) {
  return (
    <svg
      viewBox="0 0 18 12"
      className={className}
      aria-hidden="true"
      focusable="false"
      shapeRendering="crispEdges"
    >
      <rect x="2" y="2" width="14" height="8" fill="var(--color-violet)" />
      <rect x="1" y="4" width="16" height="4" fill="var(--color-violet)" />
      <rect x="2" y="2" width="14" height="1" fill="#b9a7ff" />
      <rect x="4" y="5" width="3" height="1" fill="var(--color-cream)" />
      <rect x="5" y="4" width="1" height="3" fill="var(--color-cream)" />
      <rect x="11" y="4" width="2" height="2" fill="var(--color-gold)" />
      <rect x="13" y="6" width="2" height="2" fill="var(--color-pink)" />
      <rect x="8" y="6" width="2" height="1" fill="var(--color-cyan)" />
    </svg>
  );
}

export function PixelStar({ className }: ArtProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={className}
      aria-hidden="true"
      focusable="false"
      shapeRendering="crispEdges"
      fill="currentColor"
    >
      <rect x="7" y="1" width="2" height="14" />
      <rect x="1" y="7" width="14" height="2" />
      <rect x="5" y="3" width="6" height="10" />
      <rect x="3" y="5" width="10" height="6" />
    </svg>
  );
}

export function PixelHeart({ className }: ArtProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={className}
      aria-hidden="true"
      focusable="false"
      shapeRendering="crispEdges"
      fill="currentColor"
    >
      <rect x="2" y="3" width="4" height="2" />
      <rect x="10" y="3" width="4" height="2" />
      <rect x="1" y="5" width="14" height="4" />
      <rect x="2" y="9" width="12" height="2" />
      <rect x="4" y="11" width="8" height="2" />
      <rect x="6" y="13" width="4" height="2" />
      <rect x="3" y="4" width="2" height="1" fill="var(--color-cream)" opacity="0.75" />
    </svg>
  );
}

export function PixelCoin({ className }: ArtProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={className}
      aria-hidden="true"
      focusable="false"
      shapeRendering="crispEdges"
      fill="currentColor"
    >
      <rect x="5" y="1" width="6" height="2" />
      <rect x="3" y="3" width="10" height="2" />
      <rect x="1" y="5" width="14" height="6" />
      <rect x="3" y="11" width="10" height="2" />
      <rect x="5" y="13" width="6" height="2" />
      <rect x="6" y="4" width="2" height="5" fill="var(--color-cream)" opacity="0.7" />
    </svg>
  );
}

export function PixelGhost({ className }: ArtProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
      focusable="false"
      shapeRendering="crispEdges"
    >
      <g fill="currentColor">
        <rect x="7" y="2" width="10" height="2" />
        <rect x="5" y="4" width="14" height="3" />
        <rect x="3" y="6" width="18" height="12" />
        <rect x="3" y="18" width="5" height="4" />
        <rect x="9" y="18" width="5" height="3" />
        <rect x="15" y="18" width="6" height="4" />
      </g>
      <g fill="var(--color-night)">
        <rect x="8" y="8" width="3" height="5" />
        <rect x="14" y="8" width="3" height="5" />
      </g>
      <rect x="5" y="4" width="2" height="2" fill="var(--color-cream)" opacity="0.55" />
    </svg>
  );
}

/**
 * Arcade CRT with a tiny pixel landscape and adventurer on screen.
 * Pure rectangles/paths so it stays crisp at any size and needs no network assets.
 */
export function HeroScene({ className }: ArtProps) {
  return (
    <svg
      viewBox="0 0 400 344"
      className={className}
      aria-hidden="true"
      focusable="false"
      shapeRendering="crispEdges"
    >
      <defs>
        <clipPath id="pixel-crt-clip">
          <rect x="68" y="64" width="264" height="152" />
        </clipPath>
        <pattern id="pixel-crt-scan" width="4" height="4" patternUnits="userSpaceOnUse">
          <rect width="4" height="2" fill="#03040d" opacity="0.22" />
        </pattern>
      </defs>

      {/* floor + stand */}
      <rect x="64" y="326" width="272" height="6" fill="#060712" opacity="0.65" />
      <rect x="166" y="280" width="68" height="12" fill="#221d52" />
      <rect x="150" y="292" width="100" height="10" fill="#2c2666" />
      <rect x="112" y="302" width="176" height="12" fill="#3a3382" />
      <rect x="104" y="314" width="44" height="12" fill="#1a1740" />
      <rect x="252" y="314" width="44" height="12" fill="#1a1740" />

      {/* cabinet shadow + body */}
      <path
        d="M40 20 H360 V28 H376 V44 H384 V256 H376 V272 H360 V280 H40 V272 H24 V256 H16 V44 H24 V28 H40 Z"
        fill="#151238"
        transform="translate(6 6)"
        opacity="0.7"
      />
      <path
        d="M40 20 H360 V28 H376 V44 H384 V256 H376 V272 H360 V280 H40 V272 H24 V256 H16 V44 H24 V28 H40 Z"
        fill="#3b3385"
      />
      {/* cabinet highlights and shade */}
      <rect x="48" y="20" width="304" height="8" fill="#544ab0" />
      <rect x="28" y="44" width="6" height="212" fill="#4b42a3" />
      <rect x="368" y="44" width="8" height="212" fill="#2a2464" />
      <rect x="40" y="272" width="320" height="8" fill="#211c52" />
      <rect x="12" y="64" width="4" height="68" fill="#544ab0" opacity="0.7" />

      {/* bezel recess + screen */}
      <rect x="52" y="40" width="296" height="200" fill="#151238" />
      <rect x="44" y="48" width="312" height="184" fill="#151238" />
      <rect x="60" y="56" width="280" height="168" fill="#070a1c" />
      <rect x="60" y="56" width="280" height="6" fill="#000000" opacity="0.35" />

      <g clipPath="url(#pixel-crt-clip)">
        {/* sky */}
        <rect x="68" y="64" width="264" height="152" fill="#0a1234" />
        <rect x="68" y="96" width="264" height="40" fill="#0d1944" />
        <rect x="68" y="136" width="264" height="30" fill="#112150" />

        {/* stars */}
        <rect x="88" y="78" width="3" height="3" fill="var(--color-cream)" />
        <rect x="118" y="94" width="2" height="2" fill="var(--color-cyan)" />
        <rect x="158" y="74" width="3" height="3" fill="var(--color-cream)" />
        <rect x="190" y="98" width="2" height="2" fill="var(--color-pink)" />
        <rect x="226" y="78" width="3" height="3" fill="var(--color-cream)" />
        <rect x="246" y="112" width="2" height="2" fill="var(--color-cyan)" />
        <rect x="326" y="90" width="2" height="2" fill="var(--color-cream)" />
        <rect x="98" y="118" width="2" height="2" fill="var(--color-gold)" />

        {/* pixel sun */}
        <rect x="294" y="72" width="16" height="4" fill="var(--color-gold)" />
        <rect x="286" y="76" width="32" height="4" fill="var(--color-gold)" />
        <rect x="282" y="80" width="40" height="20" fill="var(--color-gold)" />
        <rect x="286" y="100" width="32" height="4" fill="var(--color-gold)" />
        <rect x="294" y="104" width="16" height="4" fill="var(--color-gold)" />
        <rect x="290" y="84" width="6" height="6" fill="var(--color-cream)" opacity="0.55" />

        {/* clouds */}
        <rect x="80" y="110" width="44" height="6" fill="#1b2d68" />
        <rect x="88" y="104" width="28" height="6" fill="#1b2d68" />
        <rect x="112" y="116" width="38" height="6" fill="#1b2d68" />
        <rect x="206" y="124" width="34" height="5" fill="#1b2d68" />
        <rect x="214" y="119" width="18" height="5" fill="#1b2d68" />

        {/* far mountains */}
        <rect x="68" y="170" width="72" height="42" fill="#111b4a" />
        <rect x="76" y="162" width="56" height="8" fill="#111b4a" />
        <rect x="86" y="154" width="36" height="8" fill="#111b4a" />
        <rect x="96" y="146" width="16" height="8" fill="#111b4a" />
        <rect x="96" y="146" width="16" height="4" fill="#7f8fd6" />
        <rect x="104" y="154" width="8" height="3" fill="#7f8fd6" />

        <rect x="224" y="178" width="108" height="34" fill="#0e1740" />
        <rect x="240" y="170" width="76" height="8" fill="#0e1740" />
        <rect x="256" y="162" width="44" height="8" fill="#0e1740" />
        <rect x="270" y="154" width="18" height="8" fill="#0e1740" />
        <rect x="270" y="154" width="18" height="4" fill="#5c6fb8" />
        <rect x="280" y="162" width="8" height="3" fill="#5c6fb8" />

        {/* floating coins */}
        <rect x="128" y="124" width="10" height="4" fill="var(--color-gold)" />
        <rect x="124" y="128" width="18" height="12" fill="var(--color-gold)" />
        <rect x="128" y="140" width="10" height="4" fill="var(--color-gold)" />
        <rect x="128" y="128" width="3" height="6" fill="var(--color-cream)" opacity="0.7" />
        <rect x="246" y="138" width="8" height="3" fill="var(--color-gold)" />
        <rect x="243" y="141" width="14" height="9" fill="var(--color-gold)" />
        <rect x="246" y="150" width="8" height="3" fill="var(--color-gold)" />

        {/* grass + bushes */}
        <rect x="68" y="196" width="264" height="6" fill="#31ad67" />
        <rect x="68" y="202" width="264" height="10" fill="#1e704c" />
        <rect x="68" y="212" width="264" height="4" fill="#15513a" />
        <rect x="76" y="190" width="26" height="8" fill="#31ad67" />
        <rect x="84" y="186" width="12" height="4" fill="#57d985" />
        <rect x="306" y="190" width="24" height="8" fill="#31ad67" />
        <rect x="312" y="186" width="12" height="4" fill="#57d985" />
        <rect x="146" y="200" width="10" height="3" fill="#57d985" />
        <rect x="224" y="204" width="12" height="3" fill="#15513a" />
        <rect x="100" y="207" width="8" height="3" fill="#57d985" />

        {/* adventurer */}
        <rect x="180" y="154" width="18" height="6" fill="var(--color-pink)" />
        <rect x="172" y="160" width="34" height="4" fill="var(--color-pink)" />
        <rect x="184" y="154" width="6" height="2" fill="var(--color-gold)" />
        <rect x="178" y="164" width="22" height="12" fill="#ffd8a8" />
        <rect x="182" y="168" width="3" height="4" fill="#0a0c1e" />
        <rect x="193" y="168" width="3" height="4" fill="#0a0c1e" />
        <rect x="176" y="176" width="26" height="14" fill="var(--color-cyan)" />
        <rect x="176" y="184" width="26" height="3" fill="#0b5f78" />
        <rect x="170" y="178" width="6" height="10" fill="var(--color-cyan)" />
        <rect x="170" y="188" width="6" height="4" fill="#ffd8a8" />
        <rect x="202" y="178" width="6" height="10" fill="var(--color-cyan)" />
        <rect x="202" y="188" width="6" height="4" fill="#ffd8a8" />
        <rect x="178" y="190" width="8" height="10" fill="#2f2a6e" />
        <rect x="192" y="190" width="8" height="10" fill="#2f2a6e" />
        <rect x="176" y="198" width="10" height="4" fill="var(--color-gold)" />
        <rect x="190" y="198" width="10" height="4" fill="var(--color-gold)" />

        {/* scanlines + glass glare */}
        <rect x="68" y="64" width="264" height="152" fill="url(#pixel-crt-scan)" />
        <rect x="68" y="64" width="264" height="6" fill="#ffffff" opacity="0.07" />
        <rect x="76" y="72" width="4" height="20" fill="#ffffff" opacity="0.06" />
      </g>

      {/* control strip */}
      <rect x="52" y="238" width="296" height="38" fill="#241f58" />
      <rect x="68" y="244" width="24" height="24" fill="#151238" />
      <rect x="72" y="248" width="16" height="16" fill="var(--color-gold)" />
      <rect x="78" y="250" width="4" height="12" fill="#151238" />
      <rect x="104" y="244" width="24" height="24" fill="#151238" />
      <rect x="108" y="248" width="16" height="16" fill="var(--color-cyan)" />
      <rect x="114" y="250" width="4" height="12" fill="#151238" />
      <rect x="164" y="246" width="72" height="4" fill="#151238" />
      <rect x="164" y="254" width="72" height="4" fill="#151238" />
      <rect x="164" y="262" width="72" height="4" fill="#151238" />
      <rect x="300" y="248" width="8" height="8" fill="var(--color-green)" />
      <rect x="316" y="248" width="8" height="8" fill="var(--color-pink)" />
      <rect x="332" y="248" width="8" height="8" fill="var(--color-gold)" />

      {/* floating pixels outside the cabinet */}
      <rect x="4" y="58" width="6" height="6" fill="var(--color-gold)" />
      <rect x="10" y="52" width="4" height="4" fill="var(--color-cyan)" />
      <rect x="388" y="110" width="6" height="6" fill="var(--color-pink)" />
      <rect x="380" y="102" width="4" height="4" fill="var(--color-cream)" />
      <rect x="8" y="206" width="4" height="4" fill="var(--color-violet)" />
      <rect x="390" y="232" width="4" height="4" fill="var(--color-green)" />
    </svg>
  );
}
