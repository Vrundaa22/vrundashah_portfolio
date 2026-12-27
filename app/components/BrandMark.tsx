/** Geometric "vrund@ shah" wordmark: one rounded line weight, built from circles and straight stems. */
const STROKES = [
  // v
  "M20 53 L40 100 L60 53",
  // stem of the r
  "M76 100 V53",
  // arm of the r, u and n as one line (the u and n are matching half circles)
  "M76 71 C78 59 86 53 96 53 C106 53 110 59 110 68 V76.5 A23.5 23.5 0 0 0 157 76.5 A23.5 23.5 0 0 1 204 76.5 V100",
  // d
  "M271 20 V100 M271 76 A24 24 0 1 1 223 76 A24 24 0 1 1 271 76",
  // bowl of the a
  "M333 78 A22 22 0 1 1 289 78 A22 22 0 1 1 333 78",
  // stem of the a, sweeping up and over to the d to make the @
  "M333 56 V89 A11 11 0 0 0 355 89 V70 A42 42 0 0 0 271 70",
  // s
  "M423 62 C421 56 416 53 410 53 C402 53 397 57.5 397 64 C397 72 404 74.5 410 76 C417 77.7 424 80.5 424 88.5 C424 95.5 418 100 410 100 C403 100 398 97 396 91",
  // h
  "M444 20 V100 M444 76.5 A23.5 23.5 0 0 1 491 76.5 V100",
  // a
  "M558 53 V100 M558 76.5 A23.5 23.5 0 1 1 511 76.5 A23.5 23.5 0 1 1 558 76.5",
  // h
  "M578 20 V100 M578 76.5 A23.5 23.5 0 0 1 625 76.5 V100",
];

export default function BrandMark() {
  return (
    <svg
      className="brand-mark"
      viewBox="16 14 613 92"
      role="img"
      aria-label="Vrunda Shah"
    >
      {STROKES.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
