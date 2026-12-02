import { CommuniqueLogo } from '@/components/brand/CommuniqueLogo';

export interface LoginShowcaseProps {
  quote?: string;
  quoteAuthor?: string;
}

const DEFAULT_QUOTE =
  'The art of communication is the language of leadership.';
const DEFAULT_QUOTE_AUTHOR = 'James Humes';

export function LoginShowcase({
  quote = DEFAULT_QUOTE,
  quoteAuthor = DEFAULT_QUOTE_AUTHOR,
}: LoginShowcaseProps) {
  return (
    <div className="flex h-full flex-col justify-between gap-2.5 px-1 py-1 sm:px-2 lg:px-2 lg:py-1">
      <div className="hidden items-center lg:flex">
        <CommuniqueLogo size="lg" />
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 top-2 bottom-2 rounded-full bg-[#61dca3]/[0.05] blur-3xl"
        />
        <svg
          viewBox="66 14 470 350"
          className="relative h-auto max-h-[clamp(235px,42dvh,340px)] w-full select-none"
          role="img"
          aria-label="Illustration of an administrator managing blog posts, gallery uploads, and edge cache settings on a workstation"
        >
          <defs>
            <linearGradient id="cq-sweater" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#61dca3" />
              <stop offset="100%" stopColor="#10b981" />
            </linearGradient>
            <linearGradient id="cq-desk" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3f3f46" />
              <stop offset="50%" stopColor="#52525b" />
              <stop offset="100%" stopColor="#3f3f46" />
            </linearGradient>
            <radialGradient id="cq-screen-glow" cx="50%" cy="45%" r="55%">
              <stop offset="0%" stopColor="#61dca3" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#61dca3" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Soft screen halo */}
          <circle cx="340" cy="160" r="135" fill="url(#cq-screen-glow)" />

          {/* Floor line */}
          <line
            x1="70"
            y1="356"
            x2="532"
            y2="356"
            stroke="#ffffff"
            strokeOpacity="0.14"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Decorative floating nodes around monitor */}
          <circle cx="238" cy="112" r="3" fill="#61dca3" fillOpacity="0.7" />
          <circle cx="272" cy="54" r="2.5" fill="#ffffff" fillOpacity="0.45" />
          <circle cx="318" cy="30" r="3" fill="#61dca3" fillOpacity="0.85" />
          <circle cx="364" cy="34" r="2.5" fill="#ffffff" fillOpacity="0.4" />
          <circle cx="436" cy="108" r="3" fill="#61dca3" fillOpacity="0.65" />

          {/* Floating badge 1: Security Lock */}
          <g transform="translate(244 64)">
            <circle
              cx="16"
              cy="16"
              r="14"
              fill="#18181b"
              stroke="#61dca3"
              strokeOpacity="0.65"
              strokeWidth="1.5"
            />
            <rect x="10.5" y="14.5" width="11" height="8" rx="2" fill="#61dca3" />
            <path
              d="M13 14.5V12.5a3 3 0 0 1 6 0v2"
              stroke="#61dca3"
              strokeWidth="1.7"
              fill="none"
            />
          </g>

          {/* Floating badge 2: Blog Draft */}
          <g transform="translate(284 36)">
            <circle
              cx="16"
              cy="16"
              r="14"
              fill="#18181b"
              stroke="#ffffff"
              strokeOpacity="0.25"
              strokeWidth="1.5"
            />
            <rect
              x="9.5"
              y="10.5"
              width="13"
              height="11"
              rx="2"
              fill="none"
              stroke="#e4e4e7"
              strokeWidth="1.5"
            />
            <path
              d="M12.5 14h7M12.5 17.5h4.5"
              stroke="#61dca3"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </g>

          {/* Floating badge 3: Verified Sync */}
          <g transform="translate(328 24)">
            <circle cx="16" cy="16" r="15" fill="#61dca3" />
            <path
              d="M10.5 16.2l3.6 3.6 7.4-7.6"
              stroke="#09090b"
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </g>

          {/* Floating badge 4: Gallery Photo */}
          <g transform="translate(372 38)">
            <circle
              cx="16"
              cy="16"
              r="14"
              fill="#18181b"
              stroke="#ffffff"
              strokeOpacity="0.25"
              strokeWidth="1.5"
            />
            <rect
              x="9.5"
              y="10.5"
              width="13"
              height="11"
              rx="2"
              fill="none"
              stroke="#e4e4e7"
              strokeWidth="1.5"
            />
            <circle cx="13" cy="14" r="1.3" fill="#61dca3" />
            <path
              d="M10.5 20l3.5-3.5 2.5 2.2 2-2 3 3.3"
              stroke="#61dca3"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </g>

          {/* Floating badge 5: Edge CDN Globe */}
          <g transform="translate(410 66)">
            <circle
              cx="15"
              cy="15"
              r="13.5"
              fill="#18181b"
              stroke="#61dca3"
              strokeOpacity="0.5"
              strokeWidth="1.5"
            />
            <circle
              cx="15"
              cy="15"
              r="6"
              fill="none"
              stroke="#e4e4e7"
              strokeWidth="1.3"
            />
            <ellipse
              cx="15"
              cy="15"
              rx="2.7"
              ry="6"
              fill="none"
              stroke="#61dca3"
              strokeWidth="1.2"
            />
            <line
              x1="9"
              y1="15"
              x2="21"
              y2="15"
              stroke="#e4e4e7"
              strokeWidth="1.1"
            />
          </g>

          {/* Desk legs */}
          <path
            d="M210 232L186 356M238 232L218 356M424 232L442 356M452 232L474 356"
            stroke="#52525b"
            strokeWidth="6"
            strokeLinecap="round"
          />

          {/* Desk tabletop */}
          <rect x="184" y="222" width="292" height="11" rx="4" fill="url(#cq-desk)" />
          <line
            x1="188"
            y1="222.5"
            x2="472"
            y2="222.5"
            stroke="#61dca3"
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />

          {/* Monitor stand */}
          <path d="M328 202h24l5 16h-34z" fill="#3f3f46" />
          <rect x="306" y="216" width="68" height="6" rx="3" fill="#52525b" />

          {/* Monitor frame */}
          <rect
            x="250"
            y="92"
            width="180"
            height="112"
            rx="10"
            fill="#18181b"
            stroke="#52525b"
            strokeWidth="2"
          />
          <rect x="258" y="100" width="164" height="96" rx="6" fill="#09090b" />

          {/* Monitor screen UI mockup */}
          <rect x="266" y="107" width="148" height="12" rx="3" fill="#18181b" />
          <circle cx="274" cy="113" r="2.2" fill="#61dca3" />
          <circle cx="281" cy="113" r="2.2" fill="#52525b" />
          <circle cx="288" cy="113" r="2.2" fill="#52525b" />
          <rect
            x="374"
            y="110"
            width="32"
            height="6"
            rx="3"
            fill="#61dca3"
            fillOpacity="0.3"
          />

          {/* Left column inside monitor: admin profile & auth shield */}
          <rect
            x="266"
            y="124"
            width="64"
            height="64"
            rx="5"
            fill="#141417"
            stroke="#27272a"
          />
          <circle
            cx="298"
            cy="142"
            r="9"
            fill="#61dca3"
            fillOpacity="0.2"
            stroke="#61dca3"
            strokeWidth="1.5"
          />
          <circle cx="298" cy="140" r="3" fill="#61dca3" />
          <path d="M292 148c1.5-2.5 10.5-2.5 12 0" fill="#61dca3" />
          <rect x="276" y="158" width="44" height="5" rx="2.5" fill="#3f3f46" />
          <rect x="282" y="167" width="32" height="4" rx="2" fill="#27272a" />
          <rect x="276" y="176" width="44" height="7" rx="3" fill="#61dca3" />

          {/* Right column inside monitor: photo + blog cards */}
          <rect
            x="336"
            y="124"
            width="78"
            height="30"
            rx="5"
            fill="#141417"
            stroke="#27272a"
          />
          <rect
            x="342"
            y="130"
            width="22"
            height="18"
            rx="3"
            fill="#61dca3"
            fillOpacity="0.25"
            stroke="#61dca3"
            strokeOpacity="0.5"
          />
          <rect
            x="369"
            y="132"
            width="36"
            height="4"
            rx="2"
            fill="#e4e4e7"
            fillOpacity="0.7"
          />
          <rect x="369" y="140" width="26" height="4" rx="2" fill="#52525b" />

          <rect
            x="336"
            y="158"
            width="78"
            height="30"
            rx="5"
            fill="#141417"
            stroke="#27272a"
          />
          <rect
            x="342"
            y="164"
            width="48"
            height="4"
            rx="2"
            fill="#61dca3"
            fillOpacity="0.8"
          />
          <rect x="342" y="172" width="62" height="3.5" rx="1.75" fill="#52525b" />
          <rect x="342" y="179" width="40" height="3.5" rx="1.75" fill="#3f3f46" />

          {/* Coffee mug on right side of desk */}
          <g transform="translate(390 204)">
            <rect x="0" y="0" width="15" height="18" rx="3" fill="#e4e4e7" />
            <path
              d="M15 4.5h3a2.5 2.5 0 0 1 0 5h-3"
              fill="none"
              stroke="#e4e4e7"
              strokeWidth="2"
            />
            <rect
              x="2"
              y="3"
              width="11"
              height="3"
              rx="1"
              fill="#61dca3"
              fillOpacity="0.65"
            />
          </g>

          {/* Vertical archive binders on desk */}
          <g transform="translate(422 164)">
            <rect x="0" y="2" width="13" height="56" rx="2" fill="#10b981" />
            <rect
              x="3"
              y="10"
              width="7"
              height="12"
              rx="1"
              fill="#ecfdf5"
              fillOpacity="0.85"
            />
            <rect x="15" y="0" width="13" height="58" rx="2" fill="#61dca3" />
            <rect
              x="18"
              y="10"
              width="7"
              height="12"
              rx="1"
              fill="#09090b"
              fillOpacity="0.75"
            />
            <rect x="30" y="4" width="13" height="54" rx="2" fill="#34d399" />
            <rect
              x="33"
              y="12"
              width="7"
              height="12"
              rx="1"
              fill="#ecfdf5"
              fillOpacity="0.85"
            />
          </g>

          {/* Under-desk storage case */}
          <g transform="translate(292 312)">
            <path
              d="M16 0v-6a5 5 0 0 1 5-5h12a5 5 0 0 1 5 5v6"
              fill="none"
              stroke="#a1a1aa"
              strokeWidth="2.5"
            />
            <rect
              x="0"
              y="0"
              width="54"
              height="44"
              rx="5"
              fill="#27272a"
              stroke="#52525b"
              strokeWidth="1.5"
            />
            <rect x="4" y="4" width="46" height="18" rx="3" fill="#3f3f46" />
            <rect x="23" y="18" width="8" height="6" rx="1.5" fill="#61dca3" />
          </g>

          {/* Potted plant on right */}
          <g transform="translate(458 266)">
            <path
              d="M24 54C10 42 2 24 8 10c12 4 22 22 20 44z"
              fill="#34d399"
              fillOpacity="0.85"
            />
            <path
              d="M28 54C26 30 34 6 44 0c6 14 0 36-12 54z"
              fill="#61dca3"
            />
            <path
              d="M32 54c10-12 24-22 32-18-2 14-14 20-28 20z"
              fill="#10b981"
            />
            <path
              d="M14 52h32l-5 38H19z"
              fill="#3f3f46"
              stroke="#52525b"
              strokeWidth="1.5"
            />
            <rect x="12" y="48" width="36" height="6" rx="2" fill="#52525b" />
          </g>

          {/* Office chair */}
          <path
            d="M104 270l-14 86M170 270l14 86M102 320h70"
            stroke="#52525b"
            strokeWidth="5.5"
            strokeLinecap="round"
          />
          <path
            d="M84 196c0-6 5-11 11-11h38c6 0 11 5 11 11l10 64H96z"
            fill="#3f3f46"
            stroke="#52525b"
            strokeWidth="1.5"
          />
          <rect x="94" y="256" width="94" height="14" rx="6" fill="#52525b" />

          {/* Seated administrator character */}
          <path
            d="M146 232h66c10 0 16 7 16 17l-2 92h-22l-3-76h-58z"
            fill="#27272a"
            stroke="#52525b"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M168 256l14 85h20l-8-85z" fill="#1f1f23" />
          <path
            d="M174 340h22l12 9c2 2 1 7-3 7h-31z"
            fill="#09090b"
            stroke="#61dca3"
            strokeOpacity="0.45"
            strokeWidth="1.3"
          />
          <path
            d="M202 340h22l12 9c2 2 1 7-3 7h-31z"
            fill="#18181b"
            stroke="#61dca3"
            strokeOpacity="0.6"
            strokeWidth="1.3"
          />

          {/* Sweater & reaching arm */}
          <path
            d="M128 144c8-8 24-10 34-2l18 48 44 20c5 2 6 8 2 11-4 3-9 2-14 0l-42-15-6 30h-46l6-66z"
            fill="url(#cq-sweater)"
          />
          <ellipse cx="228" cy="218" rx="8" ry="4.5" fill="#e8b490" />

          {/* Head & hair */}
          <circle cx="158" cy="116" r="17" fill="#e8b490" />
          <path
            d="M142 104c4-14 23-18 32-7 5 6 4 14 0 19-4-7-10-10-16-8-4 8-5 24-3 36 2 14-3 30-16 36-16 8-30-2-32-18-2-18 11-44 35-58z"
            fill="#18181b"
            stroke="#3f3f46"
            strokeWidth="1.5"
          />
        </svg>
      </div>

      <figure className="mx-auto w-full max-w-lg pb-1 text-center">
        <blockquote className="text-base leading-snug font-semibold tracking-tight text-zinc-100 sm:text-[17px] lg:text-[19px]">
          &ldquo;{quote}&rdquo;
        </blockquote>
        <figcaption className="mt-1.5 font-mono text-[11px] tracking-[0.2em] text-[#61dca3]/90 uppercase">
          {quoteAuthor}
        </figcaption>
      </figure>
    </div>
  );
}
