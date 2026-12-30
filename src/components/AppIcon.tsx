import type { LucideIcon } from 'lucide-react';
import {
  Activity,
  AudioLines,
  Cable,
  Car,
  Cast,
  Gauge,
  PhoneOff,
  QrCode,
  Shuffle,
  SlidersHorizontal,
  Tv,
  Wallet,
} from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  eq: SlidersHorizontal,
  spectrum: AudioLines,
  quieto: PhoneOff,
  qr: QrCode,
  drift: Car,
  mirror: Cast,
  tv: Tv,
  portfolio: Wallet,
  sorteador: Shuffle,
  bridge: Cable,
  limiter: Gauge,
  rig: Activity,
};

interface AppIconProps {
  name: string;
  src?: string;
  color: string;
  size?: number;
  className?: string;
}

/**
 * Real launcher icon when one exists (extracted from the APK or from the
 * store assets), otherwise a generated gradient tile with a lucide glyph.
 */
export function AppIcon({ name, src, color, size = 56, className = '' }: AppIconProps) {
  const radius = Math.round(size * 0.24);

  if (src) {
    return (
      <img
        src={src}
        alt=""
        width={size}
        height={size}
        decoding="async"
        className={`shrink-0 object-cover ring-1 ring-white/10 ${className}`}
        style={{ width: size, height: size, borderRadius: radius, background: '#0B0E15' }}
      />
    );
  }

  const Glyph = iconMap[name] ?? SlidersHorizontal;
  const gradientId = `icon-gradient-${name}`;

  return (
    <div
      className={`relative flex shrink-0 items-center justify-center overflow-hidden ring-1 ring-white/10 ${className}`}
      style={{ width: size, height: size, borderRadius: radius, background: '#0B0E15' }}
      aria-hidden="true"
    >
      <svg width={size} height={size} className="absolute inset-0">
        <defs>
          <radialGradient id={gradientId} cx="30%" cy="20%" r="90%">
            <stop offset="0%" stopColor={color} stopOpacity="0.55" />
            <stop offset="55%" stopColor={color} stopOpacity="0.12" />
            <stop offset="100%" stopColor="#0B0E15" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width={size} height={size} fill={`url(#${gradientId})`} />
      </svg>
      <div
        className="absolute inset-0 opacity-60"
        style={{
          background: `radial-gradient(120% 120% at 75% 90%, ${color}22, transparent 60%)`,
        }}
      />
      <Glyph
        size={size * 0.46}
        strokeWidth={1.8}
        style={{ color, filter: `drop-shadow(0 0 10px ${color}66)` }}
      />
    </div>
  );
}
