"use client";

import React, { useState } from "react";
import Image from "next/image";

interface PlayerAvatarProps {
  src?: string | null;
  name: string;
  sizeClass?: string;
  className?: string;
  highlightBorder?: boolean;
}

function getInitials(name: string): string {
  const parts = (name || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return "AV";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default function PlayerAvatar({
  src,
  name,
  sizeClass = "w-16 h-16",
  className = "",
  highlightBorder = false,
}: PlayerAvatarProps) {
  const [hasError, setHasError] = useState(false);
  const showRealPhoto = Boolean(src && src.trim() !== "" && !hasError);
  const initials = getInitials(name);

  return (
    <div
      className={`relative ${sizeClass} rounded-2xl overflow-hidden bg-slate-900 border-2 ${
        highlightBorder
          ? "border-pink-500/70 shadow-[0_0_15px_rgba(233,30,99,0.25)]"
          : "border-slate-700/90 group-hover:border-cyan-400/80"
      } transition-colors duration-300 shrink-0 shadow-md ${className}`}
    >
      {showRealPhoto ? (
        <Image
          src={src as string}
          alt={name}
          fill
          unoptimized
          onError={() => setHasError(true)}
          className="object-cover group-hover:scale-110 transition-transform duration-500"
        />
      ) : (
        <>
          <Image
            src="/images/default-player-avatar.jpg"
            alt={name}
            fill
            unoptimized
            className="object-cover opacity-95 group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent pointer-events-none" />
          <span
            aria-hidden="true"
            className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded-md bg-slate-950/85 backdrop-blur-sm border border-cyan-400/40 text-[10px] font-black leading-none tracking-wider text-cyan-300 shadow-[0_0_8px_rgba(0,229,255,0.25)]"
          >
            {initials}
          </span>
        </>
      )}
    </div>
  );
}
