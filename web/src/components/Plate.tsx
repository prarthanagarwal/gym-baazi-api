import { useId } from 'react';
import { steel, yellow } from '../lib/plates';

export type Face = {
  color: string;
  top?: string;
  bottom?: string;
  /** Words on the hub, which gets bigger to fit them. */
  hub?: string;
  /** A picture in place of the hub. */
  picture?: string;
  /** A code to scan. It and the words under it are only on screens big enough to scan from. */
  code?: string;
  /** The yellow band around the rim, from 0 to 1. */
  ring?: number;
  tilt?: number;
};

/** The app's bumper plate (`Plates.swift`), on the same 400-point square. */
export default function Plate({ color, top = '', bottom = '', hub, picture, code, ring }: Face) {
  const id = useId();
  const wide = hub !== undefined;
  const size = (text: string, most: number) => Math.min(most, 520 / text.length);
  const topSize = size(top, 50);
  const bottomSize = size(bottom, 28);
  const inner = 158 - topSize * 0.35;
  const outer = 158 + bottomSize * 0.35;
  return (
    <svg viewBox="0 0 400 400" className="block size-full overflow-visible" aria-hidden="true">
      <circle cx="200" cy="200" r="199" fill={color} className="transition-[fill] duration-300" />
      <g fill="none">
        <circle cx="200" cy="200" r="194" stroke="#fff" strokeOpacity=".28" strokeWidth="3" />
        <circle cx="200" cy="200" r="122" fill="#000" fillOpacity=".16" stroke="#000" strokeOpacity=".28" strokeWidth="4" />
        <path
          d="M257.6 120.7A98 98 0 0 1 297.5 189.8M239.9 289.5A98 98 0 0 1 160.1 289.5M102.5 189.8A98 98 0 0 1 142.4 120.7"
          stroke="#000" strokeOpacity=".5" strokeWidth="22" strokeLinecap="round"
          style={wide || picture ? { opacity: 'calc(1 - var(--dressed, 1))' } : undefined}
        />
        {ring !== undefined && (
          <>
            <circle cx="200" cy="200" r="190" stroke="#000" strokeOpacity=".35" strokeWidth="16" />
            <circle
              cx="200" cy="200" r="190" stroke={yellow} strokeWidth="16" strokeLinecap="round" transform="rotate(-90 200 200)"
              pathLength="1" strokeDasharray={`${ring} 1`} className="transition-[stroke-dasharray] duration-1000 ease-linear"
            />
          </>
        )}
        <path id={`${id}t`} d={`M${200 - inner} 200A${inner} ${inner} 0 0 1 ${200 + inner} 200`} />
        <path id={`${id}b`} d={`M${200 - outer} 200A${outer} ${outer} 0 0 0 ${200 + outer} 200`} />
      </g>
      <g style={{ opacity: 'var(--dressed, 1)' }}>
        {picture ? (
          <>
            <clipPath id={`${id}p`}><circle cx="200" cy="200" r="128" /></clipPath>
            <circle cx="200" cy="200" r="128" fill="#2B2D34" />
            <image href={picture} x="90" y="100" width="220" height="200" clipPath={`url(#${id}p)`} />
          </>
        ) : (
          <>
            <circle cx="200" cy="200" r={wide ? 103 : 62} fill={steel} stroke="#000" strokeOpacity=".35" strokeWidth="3" />
            <circle cx="200" cy="200" r={wide ? 95 : 54} fill="none" stroke="#fff" strokeOpacity=".6" strokeWidth="2" />
            {!wide && <circle cx="200" cy="200" r="26" fill="#141518" />}
          </>
        )}
        {code && (
          <g className="hidden lg:block">
            <circle cx="200" cy="200" r="122" fill="#fff" />
            <image href={code} x="118" y="118" width="164" height="164" />
          </g>
        )}
        <g className="big" fill="#fff" textAnchor="middle">
          <text fontSize={topSize}><textPath href={`#${id}t`} startOffset="50%">{top}</textPath></text>
          <text fontSize={bottomSize} className={code && 'hidden lg:block'}><textPath href={`#${id}b`} startOffset="50%">{bottom}</textPath></text>
          {wide && (
            <text x="200" y="200" dy=".35em" fontSize={Math.min(110, 250 / hub.length)} fill="#141518" className="tabular-nums">{hub}</text>
          )}
        </g>
      </g>
    </svg>
  );
}
