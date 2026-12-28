import type { ReactNode } from 'react';
import Plate from './Plate';

/** A page to read: a band of plate color, then text on the light floor. */
export default function Page({ className, plate, title, note, children }: {
  className: string;
  plate: string;
  title: string;
  note: string;
  children: ReactNode;
}) {
  return (
    <>
      <div className={`pad relative overflow-hidden pb-14 pt-32 lg:pb-20 lg:pt-44 ${className}`}>
        <div className="plate-shadow absolute -right-[34vw] top-20 w-[60vw] rotate-45 rounded-full lg:-right-[6vw] lg:top-24 lg:w-[38vw]"><Plate color={plate} /></div>
        <h1 className="relative max-w-[11ch] text-[clamp(2.75rem,7vw,6rem)]">{title}</h1>
        <p className="relative mt-5 text-xl font-semibold">{note}</p>
      </div>
      <div className="floor-light pad relative py-14 lg:py-20">{children}</div>
    </>
  );
}
