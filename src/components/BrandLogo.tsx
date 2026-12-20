import React from "react";

interface BrandLogoProps {
  idSuffix?: string;
  className?: string;
}

export function BrandLogo({
  idSuffix = "default",
  className = "w-full h-full",
}: BrandLogoProps) {
  const blackId = `dmBlackGrad-${idSuffix}`;
  const redId = `dmRedGrad-${idSuffix}`;

  return (
    <svg
      viewBox="0 0 120 110"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="DEMITECH DM Monogram"
    >
      <defs>
        <linearGradient
          id={blackId}
          x1="0"
          y1="0"
          x2="120"
          y2="110"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#52525B" />
          <stop offset="50%" stopColor="#18181B" />
          <stop offset="100%" stopColor="#09090B" />
        </linearGradient>
        <linearGradient
          id={redId}
          x1="35"
          y1="25"
          x2="85"
          y2="95"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FF3B3B" />
          <stop offset="55%" stopColor="#E60000" />
          <stop offset="100%" stopColor="#990000" />
        </linearGradient>
      </defs>
      <path
        d="M14 96V34C14 17 26 8 44 8H76C96 8 108 21 108 44V64C108 86 96 96 74 96H62V81H73C86 81 92 75 92 62V45C92 31 85 24 72 24H67L60 32L53 24H46C34 24 29 30 29 42V96H14Z"
        fill={`url(#${blackId})`}
        stroke="#71717A"
        strokeWidth="1.5"
      />
      <path
        d="M39 96V34H52L60 44L68 34H81V71H68V54L60 64L52 54V96H39Z"
        fill={`url(#${redId})`}
      />
    </svg>
  );
}

