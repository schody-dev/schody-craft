/**
 * Rekonstrukcja znaku Schodów ze zdjęć lokalu (plakat Happy Hours i tablica
 * kawowa): litery S-C-H-O-D-Y schodzące po kolejnych stopniach schodów.
 */
export default function SchodyLogo({ className }: { className?: string }) {
  const letters = ["S", "C", "H", "O", "D", "Y"];
  return (
    <svg className={className} viewBox="0 0 168 78" role="img" aria-label="Schody" focusable="false">
      <path
        d="M6 14 H34 V26 H62 V38 H90 V50 H118 V62 H146"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinejoin="miter"
      />
      {letters.map((letter, i) => (
        <text
          key={letter}
          x={12 + i * 28}
          y={12 + i * 12}
          fontFamily="Archivo, Arial, sans-serif"
          fontWeight="600"
          fontSize="16"
          fill="currentColor"
        >
          {letter}
        </text>
      ))}
      <circle cx="158" cy="62" r="4" fill="#f2543f" />
    </svg>
  );
}
