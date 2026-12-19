/** Product image from the sprite (replace with real photos from the admin panel). */
export default function Pump({ i, s = 0.9, label }: { i: number; s?: number; label: string }) {
  return (
    <div role="img" aria-label={label}
      style={{ width: 130 * s, height: 178 * s, backgroundImage: 'url(/images/pumps.png)', backgroundSize: `${520 * s}px ${178 * s}px`, backgroundPosition: `${-130 * s * i}px 0`, backgroundRepeat: 'no-repeat' }} />
  );
}
