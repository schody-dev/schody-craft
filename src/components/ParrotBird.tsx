export default function ParrotBird({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 200 270" role="img" aria-hidden="true" focusable="false">
      {/* ogon ary — długie pióra schodzące w dół */}
      <path d="M86 150 C70 196 58 232 44 262 C58 258 72 240 84 214 C92 196 96 172 96 152 Z" fill="#1d6fb8" />
      <path d="M98 154 C92 200 88 234 84 264 C96 252 104 228 108 198 C110 180 108 164 104 152 Z" fill="#c93b2e" />
      {/* korpus */}
      <path d="M118 52 C146 66 156 98 148 132 C141 162 120 182 96 180 C72 178 58 156 62 124 C66 92 88 44 118 52 Z" fill="#d94335" />
      {/* pierś */}
      <path d="M126 78 C142 96 144 124 132 148 C122 166 104 174 92 166 C108 140 118 108 126 78 Z" fill="#e8604c" />
      {/* skrzydło: żółć i błękit ary */}
      <path d="M84 92 C106 84 128 96 132 118 C124 146 102 162 80 158 C66 136 68 106 84 92 Z" fill="#f2b33d" />
      <path d="M82 122 C100 114 120 122 126 136 C116 156 96 164 80 158 C72 146 74 130 82 122 Z" fill="#1d6fb8" />
      <path d="M86 104 C100 98 114 104 120 114 C110 126 94 130 84 124 C80 116 81 108 86 104 Z" fill="#f6c65c" />
      {/* głowa */}
      <circle cx="126" cy="46" r="30" fill="#d94335" />
      <path d="M132 24 C146 30 152 44 148 58 C140 66 128 66 122 58 C120 44 124 30 132 24 Z" fill="#f3e3cf" />
      {/* dziób */}
      <path d="M148 34 C168 38 176 52 168 66 C162 76 148 78 142 68 C150 58 150 46 148 34 Z" fill="#efe6d8" />
      <path d="M146 66 C154 64 160 68 158 76 C152 84 142 82 140 74 Z" fill="#3a3436" />
      {/* oko */}
      <circle cx="134" cy="44" r="6.5" fill="#fff8ee" />
      <circle cx="135" cy="44" r="3.4" fill="#241d1b" />
      {/* nogi i gałąź */}
      <path d="M92 178 L90 196 M112 176 L114 196" stroke="#6b4a2f" strokeWidth="5" strokeLinecap="round" />
      <path d="M34 202 C84 192 140 192 182 204" stroke="#7a5636" strokeWidth="8" fill="none" strokeLinecap="round" />
      <path d="M150 198 C160 186 174 182 186 186 C178 196 164 202 150 198 Z" fill="#2e7d5b" />
      <path d="M52 200 C44 188 32 184 20 188 C28 198 40 203 52 200 Z" fill="#35916a" />
    </svg>
  );
}
